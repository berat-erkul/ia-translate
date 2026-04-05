# Synonym Visual Vocabulary

Search an English word and see its synonyms arranged in a visual circle, each paired with an image to help the word stick in your memory.

## Getting started

1. Install dependencies:

```bash
npm install
```

2. Create a `.env.local` file from the example:

```bash
cp .env.example .env.local
```

3. Add your [Pexels API key](https://www.pexels.com/api/) to `.env.local`:

```
PEXELS_API_KEY=your_key_here
```

4. Start the dev server:

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

## Environment variables

| Variable | Required | Description |
|----------|----------|-------------|
| `PEXELS_API_KEY` | Yes | Free API key from [pexels.com/api](https://www.pexels.com/api/) |

## Deploy to Vercel

1. Connect this repo to [Vercel](https://vercel.com).
2. Go to **Project → Settings → Environment Variables** and add `PEXELS_API_KEY`.
3. Every push will auto-deploy. See [vercel.com/docs](https://vercel.com/docs) for details.
