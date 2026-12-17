# Lakshmi Marneedi, portfolio

Personal portfolio built with React, TypeScript and Vite, with an AI assistant powered by Claude.

## Run locally

```bash
npm install
npm run dev       # http://localhost:5173
npm run build     # type-checks and builds to dist/
```

## Turn on the AI assistant

The "Ask my AI anything about me" box calls Claude through a small server function (`api/chat.ts`), so your API key is never exposed in the browser.

1. Get an API key from https://platform.claude.com
2. Copy `.env.example` to `.env.local` and paste the key after `ANTHROPIC_API_KEY=`
3. Restart `npm run dev`

Without a key, the box still works using built-in quick answers (it shows "Quick answers mode").

What the assistant knows comes from `src/data.ts`, so keep that file up to date.
The model is Claude Opus 5.5 at low effort with short replies; settings live in `server/chat.ts`.

## Deploy (Vercel, free)

1. Push this folder to a GitHub repository.
2. Import it at https://vercel.com/new (framework preset: Vite).
3. In Project Settings > Environment Variables, add `ANTHROPIC_API_KEY`.
4. Deploy. The site and `/api/chat` go live together.

Tip: set a monthly spend limit for the key in the Claude Console, since the site is public.

## Before publishing

- `public/profile.jpg`: your photo (your initials show until you add one).
- `public/Lakshmi_Marneedi_Senior_Frontend_Developer_Resume.pdf`: your résumé, for the download buttons.

## Where things live

- `src/data.ts`: your details, jobs and skills (also what the AI knows).
- `src/App.tsx`: page sections and text.
- `src/components/AskAI.tsx`: the AI chat card.
- `src/components/CommandPalette.tsx`: the Ctrl/⌘ + K menu.
- `src/styles.css`: colours, effects and layout.
- `server/chat.ts`: the Claude API call and the assistant's instructions.
