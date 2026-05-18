import { Hono } from 'hono'
import { z } from 'zod'
import { zValidator } from '@hono/zod-validator'
import { serve } from '@hono/node-server'
import { stream, streamSSE } from 'hono/streaming'

// ── Shared schemas (mirrors client schemas.ts — one source pattern) ──
const RoleSchema = z.enum(['user', 'assistant', 'system', 'tool'])
const ChatMessageSchema = z.object({
  id: z.string(),
  role: RoleSchema,
  content: z.string(),
  toolCalls: z.array(z.object({
    id: z.string(), name: z.string(),
    input: z.unknown(), output: z.unknown().optional(),
    state: z.enum(['pending', 'streaming', 'complete', 'error']),
  })).optional(),
  timestamp: z.number(),
})

const RoomSchema = z.object({
  id: z.string(), title: z.string(),
  description: z.string(), paradigm: z.string(),
})

// ── Demo data ──
const ROOMS = [
  { id: 'messaging', title: 'Messaging Canvas', description: 'Classic 1:1 chat with streaming text.', paradigm: 'streaming-chat' },
  { id: 'tool-call', title: 'Tool-Call Witness', description: 'Model tool calls with inline results.', paradigm: 'generative-ui' },
  { id: 'slack-thread', title: 'Slack-Style Thread', description: 'Threaded conversations with reply layers.', paradigm: 'threaded-chat' },
  { id: 'chameleon', title: 'AI Chameleon', description: 'AI morphs persona mid-conversation.', paradigm: 'adaptive-agent' },
  { id: 'headless', title: 'Headless Control Panel', description: 'Chat settings as pure data.', paradigm: 'headless-ui' },
  { id: 'multi-agent', title: 'Multi-Agent Arena', description: 'Parallel agents with side-by-side comparison.', paradigm: 'multi-agent' },
]

// ── App ──
const app = new Hono()

// GET /api/rooms — list all gallery rooms
const roomsRoute = app.get(
  '/api/rooms',
  zValidator('query', z.object({ paradigm: z.string().optional() })),
  (c) => {
    const { paradigm } = c.req.valid('query')
    const filtered = paradigm ? ROOMS.filter(r => r.paradigm === paradigm) : ROOMS
    return c.json({ rooms: filtered })
  }
)

// POST /api/chat/stream — SSE streaming endpoint with RPC contract
const chatRoute = app.post(
  '/api/chat/stream',
  zValidator('json', z.object({
    messages: z.array(ChatMessageSchema),
    config: z.object({
      temperature: z.number().min(0).max(2).default(0.7),
      model: z.string().default('claude-sonnet-4.5'),
      systemPrompt: z.string().default('You are a helpful assistant.'),
      maxTokens: z.number().min(1).max(32000).default(4096),
    }).optional(),
  })),
  (c) => {
    return streamSSE(c, async (s) => {
      const { messages } = await c.req.json()
      const lastMsg = messages[messages.length - 1]
      const responseText = `This is a simulated LLM response. In production, this would stream real tokens from ${c.req.valid('json').config?.model ?? 'the model'}.
      
The generative UI paradigm means each token arrives as a typed stream event. Your client renders incrementally.`

      for (const ch of responseText) {
        await s.writeSSE({ data: JSON.stringify({ type: 'text-delta', content: ch, messageId: `resp-${Date.now()}` }) })
        await new Promise(r => setTimeout(r, 20))
      }
      await s.writeSSE({ data: JSON.stringify({ type: 'done', messageId: `resp-${Date.now()}`, finishReason: 'stop' }) })
    })
  }
)

// GET /api/demo/:roomId — SSE demo stream for gallery rooms
const demoRoute = app.get(
  '/api/demo/:roomId',
  zValidator('param', z.object({ roomId: z.string() })),
  (c) => {
    const { roomId } = c.req.valid('param')
    const room = ROOMS.find(r => r.id === roomId)

    return streamSSE(c, async (s) => {
      if (!room) {
        await s.writeSSE({ data: JSON.stringify({ type: 'error', message: `Room '${roomId}' not found`, code: 'NOT_FOUND' }) })
        return
      }

      const demos: Record<string, string> = {
        messaging: 'Generative UI combines streaming text with dynamic component rendering. Each token arrives as a typed event, enabling fluid interfaces.',
        'tool-call': 'The model can call tools like getWeather({ location: "SF" }) and the UI renders the result as a card component inline.',
        'slack-thread': 'Threaded chats create reply trees. Each thread is its own stream, with independent loading states and reply counts.',
        chameleon: 'The AI adapts its tone. In techie mode it uses jargon. In executive mode it simplifies. The UI color scheme shifts with each persona.',
        headless: 'Temperature, model selection, and system prompts are just data. The UI is a pure function of these config values.',
        'multi-agent': 'Multiple agents respond in parallel. Compare their outputs side-by-side, with diff highlighting and token count stats.',
      }

      const text = demos[roomId] ?? 'Demo content for this room.'
      const msgId = `demo-${roomId}-${Date.now()}`

      for (const ch of text) {
        await s.writeSSE({ data: JSON.stringify({ type: 'text-delta', content: ch, messageId: msgId }) })
        await new Promise(r => setTimeout(r, 25))
      }
      await s.writeSSE({ data: JSON.stringify({ type: 'done', messageId: msgId, finishReason: 'stop' }) })
    })
  }
)

// Export AppType for RPC client inference
export type AppType = typeof roomsRoute | typeof chatRoute | typeof demoRoute
export default app

// Start server if running directly
const port = Number(process.env.PORT) || 3001
console.log(`Hono RPC server on http://localhost:${port}`)
serve({ fetch: app.fetch, port })
