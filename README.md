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

3. Add your API keys to `.env.local`:

```
PEXELS_API_KEY=your_key_here
GEMINI_API_KEY=your_key_here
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
| `GEMINI_API_KEY` | Yes | API key from [Google AI Studio](https://aistudio.google.com/apikey) |

## Production build

```bash
npm run build   # creates optimised .next output
npm start       # serves production build on port 3000
```

## Deploy to Vercel

1. Push this repo to GitHub (or GitLab / Bitbucket).
2. Go to [vercel.com/new](https://vercel.com/new) and click **Import** next to your repo.
3. Vercel auto-detects Next.js — no build settings to change.
4. Add the environment variables before deploying:
   - **Project → Settings → Environment Variables**
   - Key: `PEXELS_API_KEY` — Value: your Pexels key.
   - Key: `GEMINI_API_KEY` — Value: your Gemini key.
5. Click **Deploy**. Every push to `main` will auto-deploy.
6. (Optional) Add a custom domain under **Project → Settings → Domains**.
