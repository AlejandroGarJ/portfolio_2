# Alejandro García · 3D portfolio

My portfolio as a small 3D room. I'm sitting at my desk, and each object holds a part of my profile: click it and the camera flies to it, and the content appears on the object itself. While you read (or talk to the parrot) the rest of the room is locked until you go back (real HTML laid on the 3D surface, so links work).

| Object | What's on it |
| --- | --- |
| Monitor | Projects, as a little app with live demos and code links |
| Corkboard | Experience, as pinned notes |
| Bookshelf | Education, as diplomas on the shelves |
| Me at the desk | About me + stack: I turn around and tell you in a speech bubble |
| Byte, the parrot in the cage | Chat: he only repeats what I taught him about me |

There is also a **simple view** (plain page, no 3D) that loads by default on phones, on browsers without WebGL, and with `?view=simple`. `?lang=es|en` picks the language.

## Stack

- **React 19 + TypeScript + Vite**
- **React Three Fiber + drei** (three.js). The whole room is built from primitives in code: no 3D models to download, so the 3D chunk is ~250 KB gzipped and only loads when the 3D view is shown.
- **Netlify Functions** for the chat (`netlify/functions/chat.mts`), calling **Groq** (OpenAI-compatible API, free tier).

### How Byte the parrot answers

All the portfolio copy lives in [`src/content.ts`](src/content.ts). The chat function turns that same file into the system prompt, so the room and the parrot can never disagree. It is only a few KB, so it goes in the prompt whole: a retrieval step (RAG) would add latency and moving parts for no gain at this size. (For a real RAG with hybrid search and evals, see [rugby-laws-rag](https://github.com/AlejandroGarJ/rugby-laws-rag).)

Guardrails: answers only from the profile, replies in the visitor's language, short answers, the last 8 messages max (600 chars each), and a best-effort per-IP rate limit. The API key never reaches the browser.

## Run locally

```bash
npm install
npm run dev            # 3D site at http://localhost:5173 (chat needs the function, see below)
npx netlify dev        # site + /api/chat, with GROQ_API_KEY in your env or a .env file
```

## Deploy (Netlify, free)

1. New site from this repo. Build settings come from `netlify.toml`.
2. Environment variables: `GROQ_API_KEY` (required), `GROQ_MODEL` (optional, default `openai/gpt-oss-20b`), `GROQ_FALLBACK_MODEL` (optional, default `qwen/qwen3.8-27b`, used when the main model's daily Groq quota runs out; empty to disable), `RATE_LIMIT_PER_HOUR` (optional, default 20). Repeated opening questions are answered from an in-memory cache, so they cost no tokens.

## Customising

- Text: `src/content.ts` (Spanish and English).
- Avatar look (skin, hair, beard, glasses, clothes): `look` in `src/scene/Avatar.tsx`.
- What appears on each object: `src/scene/surfaces.tsx` (1 CSS px = 1 mm in the room, see `src/scene/Surface.tsx`).
- Camera position for each object: `src/scene/focus.ts`.
