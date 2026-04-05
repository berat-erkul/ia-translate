"use client";

import { useState, useRef, useCallback } from "react";
import SynonymRadial, { type ImageData, type ExplanationEntry } from "./SynonymRadial";

interface SynonymResult {
  center: string;
  synonyms: string[];
}

export default function SearchBar() {
  const [query, setQuery] = useState("");
  const [result, setResult] = useState<SynonymResult | null>(null);
  const [images, setImages] = useState<Record<string, ImageData>>({});
  const [explanations, setExplanations] = useState<Record<string, ExplanationEntry>>({});
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const explanationCache = useRef<Map<string, ExplanationEntry>>(new Map());

  async function fetchImage(word: string): Promise<[string, ImageData]> {
    try {
      const res = await fetch(`/api/image?q=${encodeURIComponent(word)}`);
      if (!res.ok) {
        return [word, { url: null, alt: `${word} illustration` }];
      }
      const data = await res.json();
      return [word, { url: data.url, alt: data.alt ?? `${word} illustration` }];
    } catch {
      return [word, { url: null, alt: `${word} illustration` }];
    }
  }

  const prefetchExplanations = useCallback((synonyms: string[], center: string) => {
    for (const word of synonyms) {
      if (explanationCache.current.has(word)) continue;

      explanationCache.current.set(word, { status: "loading" });
      setExplanations((prev) => ({ ...prev, [word]: { status: "loading" } }));

      fetch(`/api/word-explain?word=${encodeURIComponent(word)}&contextCenter=${encodeURIComponent(center)}`)
        .then(async (res) => {
          if (!res.ok) throw new Error(`Status ${res.status}`);
          const data = await res.json();
          const entry: ExplanationEntry = { status: "done", text: data.explanation };
          explanationCache.current.set(word, entry);
          setExplanations((prev) => ({ ...prev, [word]: entry }));
        })
        .catch(() => {
          const entry: ExplanationEntry = { status: "error" };
          explanationCache.current.set(word, entry);
          setExplanations((prev) => ({ ...prev, [word]: entry }));
        });
    }
  }, []);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    const trimmed = query.trim();
    if (!trimmed) return;

    setLoading(true);
    setError("");
    setResult(null);
    setImages({});
    setExplanations({});
    explanationCache.current.clear();

    try {
      const res = await fetch(`/api/synonyms?q=${encodeURIComponent(trimmed)}`);
      if (!res.ok) {
        const body = await res.json().catch(() => null);
        throw new Error(body?.error ?? `Error ${res.status}`);
      }
      const data: SynonymResult = await res.json();

      if (data.synonyms.length === 0) {
        setError("No synonyms found. Try a different word.");
        return;
      }

      setResult(data);

      // Fetch images in parallel
      const entries = await Promise.all(data.synonyms.map(fetchImage));
      setImages(Object.fromEntries(entries));

      // Prefetch explanations in background after images are shown
      setTimeout(() => prefetchExplanations(data.synonyms, data.center), 0);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Something went wrong.");
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="flex w-full flex-col items-center gap-8">
      <form
        onSubmit={handleSubmit}
        role="search"
        className="flex w-full max-w-xl items-center gap-3"
      >
        <label htmlFor="word-search" className="sr-only">
          Search for an English word
        </label>
        <input
          id="word-search"
          type="text"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="Enter an English word..."
          autoComplete="off"
          className="flex-1 rounded-xl border border-zinc-300 bg-white px-5 py-3 text-lg text-zinc-900 shadow-sm outline-none transition-all placeholder:text-zinc-400 focus:border-indigo-500 focus:ring-2 focus:ring-indigo-500/20 dark:border-zinc-700 dark:bg-zinc-900 dark:text-zinc-100 dark:placeholder:text-zinc-500 dark:focus:border-indigo-400 dark:focus:ring-indigo-400/20"
        />
        <button
          type="submit"
          disabled={loading}
          aria-label={loading ? "Searching…" : "Search"}
          className="rounded-xl bg-indigo-600 px-6 py-3 text-lg font-medium text-white shadow-sm transition-colors hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-indigo-500/50 disabled:opacity-50 dark:bg-indigo-500 dark:hover:bg-indigo-600"
        >
          {loading ? "…" : "Search"}
        </button>
      </form>

      <div aria-live="polite" aria-atomic="true" className="min-h-[1.5rem] text-center">
        {loading && (
          <p className="text-sm text-zinc-500 dark:text-zinc-400 animate-pulse">
            Finding synonyms and images — hang tight…
          </p>
        )}

        {error && (
          <p role="alert" className="text-sm text-red-600 dark:text-red-400">
            {error}
          </p>
        )}
      </div>

      {result && (
        <SynonymRadial
          center={result.center}
          synonyms={result.synonyms}
          images={images}
          explanations={explanations}
        />
      )}
    </div>
  );
}
