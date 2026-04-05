import { NextRequest, NextResponse } from "next/server";

interface PexelsPhoto {
  src: {
    small: string;
    medium: string;
  };
  alt: string;
}

interface PexelsResponse {
  photos: PexelsPhoto[];
}

/** Normalize env: trim, strip wrapping quotes, optional "Bearer " prefix (common copy-paste mistakes). */
function pexelsApiKeyFromEnv(): string | undefined {
  let raw =
    process.env.PEXELS_API_KEY?.trim() ??
    process.env["\ufeffPEXELS_API_KEY"]?.trim();
  if (!raw) return undefined;
  if (
    (raw.startsWith('"') && raw.endsWith('"')) ||
    (raw.startsWith("'") && raw.endsWith("'"))
  ) {
    raw = raw.slice(1, -1).trim();
  }
  if (raw.startsWith("Bearer ")) {
    raw = raw.slice(7).trim();
  }
  return raw || undefined;
}

export async function GET(request: NextRequest) {
  const q = request.nextUrl.searchParams.get("q")?.trim().toLowerCase();

  if (!q) {
    return NextResponse.json(
      { error: "Query parameter 'q' is required." },
      { status: 400 },
    );
  }

  const apiKey = pexelsApiKeyFromEnv();
  if (!apiKey) {
    const body: { error: string; hint?: string } = {
      error: "Image service is not configured.",
    };
    if (process.env.NODE_ENV === "development") {
      body.hint =
        "PEXELS_API_KEY is missing or empty after .env.local load. Use one line: PEXELS_API_KEY=your_key (no spaces around =). Restart `npm run dev` after saving.";
    }
    return NextResponse.json(body, { status: 503 });
  }

  try {
    const res = await fetch(
      `https://api.pexels.com/v1/search?query=${encodeURIComponent(q)}&per_page=1&orientation=square`,
      {
        headers: { Authorization: apiKey },
        next: { revalidate: 86400 }, // cache 24h
      },
    );

    if (res.status === 429) {
      return NextResponse.json(
        { error: "Rate limit reached. Please try again later." },
        { status: 429 },
      );
    }

    if (!res.ok) {
      throw new Error(`Pexels API error: ${res.status}`);
    }

    const data: PexelsResponse = await res.json();

    if (data.photos.length === 0) {
      return NextResponse.json({ url: null, alt: q });
    }

    const photo = data.photos[0];
    return NextResponse.json({
      url: photo.src.small,
      alt: photo.alt || `${q} illustration`,
    });
  } catch {
    return NextResponse.json(
      { error: "Failed to fetch image." },
      { status: 502 },
    );
  }
}
