import { NextRequest, NextResponse } from "next/server";

const DATAMUSE_BASE = "https://api.datamuse.com/words";

interface DatamuseWord {
  word: string;
  score?: number;
}

export async function GET(request: NextRequest) {
  const q = request.nextUrl.searchParams.get("q")?.trim().toLowerCase();

  if (!q) {
    return NextResponse.json(
      { error: "Query parameter 'q' is required." },
      { status: 400 },
    );
  }

  try {
    // First try rel_syn (strict synonyms)
    const synRes = await fetch(`${DATAMUSE_BASE}?rel_syn=${encodeURIComponent(q)}&max=10`, {
      signal: AbortSignal.timeout(8000),
    });
    if (!synRes.ok) throw new Error(`Datamuse rel_syn failed: ${synRes.status}`);
    const synData: DatamuseWord[] = await synRes.json();

    let words = normalize(synData, q);

    // If not enough, supplement with ml (means like)
    if (words.length < 6) {
      const mlRes = await fetch(`${DATAMUSE_BASE}?ml=${encodeURIComponent(q)}&max=15`, {
        signal: AbortSignal.timeout(8000),
      });
      if (!mlRes.ok) throw new Error(`Datamuse ml failed: ${mlRes.status}`);
      const mlData: DatamuseWord[] = await mlRes.json();

      const extra = normalize(mlData, q).filter((w) => !words.includes(w));
      words = [...words, ...extra];
    }

    return NextResponse.json({
      center: q,
      synonyms: words.slice(0, 6),
    });
  } catch {
    return NextResponse.json(
      { error: "Failed to fetch synonyms. Please try again." },
      { status: 502 },
    );
  }
}

/** Lowercase, deduplicate, remove the query word itself */
function normalize(data: DatamuseWord[], query: string): string[] {
  const seen = new Set<string>();
  const result: string[] = [];

  for (const item of data) {
    const w = item.word.toLowerCase();
    if (w === query || seen.has(w)) continue;
    seen.add(w);
    result.push(w);
  }

  return result;
}
