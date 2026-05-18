# Streaming Chat Gallery — Generative UI Reference

A reference gallery showcasing **6 distinct paradigms** for streaming AI chat interfaces, built with Angular 19 standalone components, signals, and a Hono SSE backend.

## Why This Exists

Modern AI interfaces aren't just text boxes. They stream tokens, render tool calls inline, adapt personas, thread conversations, and compare agent outputs side-by-side. This gallery demonstrates each paradigm as a self-contained "room" so you can study the patterns before building them into real products.

## What's Inside — The 6 Rooms

| # | Room | Paradigm | What It Shows |
|---|---|---|---|
| 1 | **Messaging Canvas** | `streaming-chat` | Tokens arrive one-by-one via a Subject stream. The last message renders with a blinking cursor while `streamState` is `'streaming'`. |
| 2 | **Tool-Call Witness** | `generative-ui` | Model calls tools mid-response. Each tool call expands to show input/output JSON. State cycles through `pending → streaming → complete`. |
| 3 | **Slack-Style Thread** | `threaded-chat` | Threaded reply layers with a channel sidebar, reply counts, and indented response hierarchy. |
| 4 | **AI Chameleon** | `adaptive-agent` | The AI switches persona (Techie / Executive / Creative) mid-conversation. The UI color scheme, border, and avatar shift to match. |
| 5 | **Headless Control Panel** | `headless-ui` | Temperature, model, system prompt, and max tokens are pure data. A settings panel modifies them; a live preview renders the effect. |
| 6 | **Multi-Agent Arena** | `multi-agent` | Two agents answer the same question in parallel. Side-by-side comparison cards with character counts and a toggleable diff view. |

## Tech Stack

| Layer | Technology | Purpose |
|---|---|---|
| UI | **Angular 19** | Standalone components, `@if`/`@for`/`@switch` control flow, signals for state |
| State | **Angular Signals** (`signal`, `computed`) | Reactive gallery store — no RxJS for state, only for streaming |
| Streaming | **RxJS Subject** + **Effect.ts** | Token-by-token typing simulation via `StreamingService` |
| Schema | **Zod** | Shared type contracts — `StreamEvent` discriminated union, `ChatMessage`, `ChatConfig` |
| Server | **Hono** + `@hono/node-server` | SSE streaming endpoints (`/api/chat/stream`, `/api/demo/:roomId`), Zod-validated RPC |
| Effects | **Effect.ts** | `Effect.gen` + `Effect.sleep` — declarative async streaming pipelines |

## Architecture

```
src/
├── app/
│   ├── app.component.ts          # Shell: header, room switcher, keyboard nav
│   ├── app.config.ts             # Angular providers
│   ├── gallery-nav.component.ts  # Dot navigation with arrow buttons
│   └── room-view.component.ts    # Route dispatcher (switch on room.id)
├── rooms/
│   ├── messaging-canvas.component.ts
│   ├── tool-call-witness.component.ts
│   ├── slack-thread.component.ts
│   ├── ai-chameleon.component.ts
│   ├── headless-control.component.ts
│   └── multi-agent-arena.component.ts
├── shared/
│   ├── schemas.ts                # Zod schemas + derived TypeScript types
│   ├── room-data.ts              # Pre-scripted demo conversations
│   └── streaming.service.ts      # GalleryStore (signals) + StreamingService (RxJS + Effect)
├── server/
│   └── index.ts                  # Hono SSE server with RPC contracts
├── styles.css                    # CSS custom properties design system
├── index.html
└── main.ts
```

**Data flow:** `GalleryStore` holds rooms, active index, messages, and config as signals. `RoomViewComponent` switches which room component renders based on `currentRoom()?.id`. Each room component injects `GalleryStore` to read messages and `StreamingService` to simulate token-by-token streaming via `events$` Subject.

**Streaming contract:** The `StreamEvent` discriminated union supports `text-delta`, `tool-call-start`, `tool-call-delta`, `tool-result`, `error`, and `done` event types — the same contract a real LLM SSE endpoint would emit.

## Getting Started

```bash
# Install dependencies
npm install

# Run both Angular dev server (port 4200) + Hono SSE server (port 3001)
npm start

# Or run them separately
npm run client   # ng serve
npm run server   # tsx src/server/index.ts
```

Open `http://localhost:4200`. Use **← → arrow keys** or the dot navigation to browse rooms.

## API Endpoints

| Method | Path | Description |
|---|---|---|
| `GET` | `/api/rooms?paradigm=` | List gallery rooms (optional paradigm filter) |
| `POST` | `/api/chat/stream` | SSE chat stream with Zod-validated body (messages + config) |
| `GET` | `/api/demo/:roomId` | SSE demo stream per room (simulated token-by-token) |

## Key Design Decisions

- **Signals over RxJS for state:** All gallery state lives in `GalleryStore` signals. RxJS `Subject` is used only for the streaming event bus.
- **Effect.ts for async orchestration:** Token streaming delays use `Effect.gen` coroutines rather than `setTimeout` chains.
- **Zod for schema-first contracts:** Types are derived from Zod schemas (`z.infer<typeof T>`). The server mirrors the same schemas for validated RPC.
- **No routing library:** Room switching is a simple signal index change — no router needed for a single-page gallery.
- **CSS custom properties as design tokens:** All colors, radii, shadows, and fonts live in `:root` variables — no CSS framework dependency.
