"use client";

import { useState } from "react";

export default function SearchBar() {
  const [query, setQuery] = useState("");
  const [searched, setSearched] = useState("");

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    const trimmed = query.trim();
    if (!trimmed) return;
    // TODO: replace with real synonym API call
    console.log("Searching for:", trimmed);
    setSearched(trimmed);
  }

  return (
    <div className="flex w-full flex-col items-center gap-8">
      <form
        onSubmit={handleSubmit}
        className="flex w-full max-w-xl items-center gap-3"
      >
        <input
          type="text"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="Enter an English word..."
          aria-label="Search for a word"
          className="flex-1 rounded-xl border border-zinc-300 bg-white px-5 py-3 text-lg text-zinc-900 shadow-sm outline-none transition-all placeholder:text-zinc-400 focus:border-indigo-500 focus:ring-2 focus:ring-indigo-500/20 dark:border-zinc-700 dark:bg-zinc-900 dark:text-zinc-100 dark:placeholder:text-zinc-500 dark:focus:border-indigo-400 dark:focus:ring-indigo-400/20"
        />
        <button
          type="submit"
          className="rounded-xl bg-indigo-600 px-6 py-3 text-lg font-medium text-white shadow-sm transition-colors hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-indigo-500/50 dark:bg-indigo-500 dark:hover:bg-indigo-600"
        >
          Search
        </button>
      </form>

      {searched && (
        <div className="flex flex-col items-center gap-2 animate-in fade-in">
          <p className="text-sm text-zinc-500 dark:text-zinc-400">
            You searched for:
          </p>
          <span className="rounded-lg bg-indigo-50 px-4 py-2 text-2xl font-semibold text-indigo-700 dark:bg-indigo-950 dark:text-indigo-300">
            {searched}
          </span>
          <p className="mt-1 text-sm text-zinc-400 dark:text-zinc-500">
            Synonyms and images will appear here in the next session.
          </p>
        </div>
      )}
    </div>
  );
}
