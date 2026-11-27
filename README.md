# angular-chat-streaming-ui

Six Angular rooms that each teach one pattern for streaming AI chat.

**Reviewed 2026-11-27** · 2026-05-18 → 2026-05-18 · 1 commit

- **What it is** — Reference gallery with token stream, tool-call witness, threads, persona shifts, headless controls, and agent arena
- **Focus** — Studying generative-UI patterns before wiring them into a product
- **Learning outcome** — Recognize six distinct chat interaction shapes and the event contract underneath them
- **Innovation** — Signals hold all gallery state while RxJS carries only the token event bus; no router and no state library
- **Build** — one-day build, 1 commit

## Screenshots / evidence

No captured visual surface — the gallery ships no screenshots, only source and SSE endpoints

## Run

```bash
npm install
npm start
npm run client   # ng serve
npm run server   # tsx src/server/index.ts
```

## Details

- A Zod-derived `StreamEvent` union spans `text-delta`, `tool-call-start`, `tool-call-delta`, `tool-result`, `error`, `done`
- Hono serves `/api/chat/stream` and `/api/demo/:roomId`; `Effect.gen` schedules token delays
- Arrow keys or dot navigation switch rooms; `GalleryStore` holds rooms, index, messages, and config as signals
