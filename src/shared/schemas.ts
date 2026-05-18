import { z } from 'zod'

// ── Stream Event (discriminated union) ──
export const StreamEventSchema = z.discriminatedUnion('type', [
  z.object({ type: z.literal('text-delta'), content: z.string(), messageId: z.string() }),
  z.object({ type: z.literal('tool-call-start'), toolCallId: z.string(), toolName: z.string(), input: z.unknown() }),
  z.object({ type: z.literal('tool-call-delta'), toolCallId: z.string(), content: z.string() }),
  z.object({ type: z.literal('tool-result'), toolCallId: z.string(), toolName: z.string(), output: z.unknown() }),
  z.object({ type: z.literal('error'), message: z.string(), code: z.string().optional() }),
  z.object({ type: z.literal('done'), messageId: z.string(), finishReason: z.string() }),
])

// ── Role ──
export const RoleSchema = z.enum(['user', 'assistant', 'system', 'tool'])

// ── Chat Message ──
export const ChatMessageSchema = z.object({
  id: z.string(),
  role: RoleSchema,
  content: z.string(),
  toolCalls: z.array(z.object({
    id: z.string(),
    name: z.string(),
    input: z.unknown(),
    output: z.unknown().optional(),
    state: z.enum(['pending', 'streaming', 'complete', 'error']),
  })).optional(),
  timestamp: z.number(),
})

// ── Chat Config (headless) ──
export const ChatConfigSchema = z.object({
  temperature: z.number().min(0).max(2).default(0.7),
  model: z.string().default('claude-sonnet-4.5'),
  systemPrompt: z.string().default('You are a helpful assistant.'),
  maxTokens: z.number().min(1).max(32000).default(4096),
})

// ── Room ──
export const RoomSchema = z.object({
  id: z.string(),
  title: z.string(),
  description: z.string(),
  paradigm: z.string(),
})

// ── Gallery ──
export const GallerySchema = z.object({
  rooms: z.array(RoomSchema),
})

// ── Derived types ──
export type StreamEvent = z.infer<typeof StreamEventSchema>
export type Role = z.infer<typeof RoleSchema>
export type ChatMessage = z.infer<typeof ChatMessageSchema>
export type ChatConfig = z.infer<typeof ChatConfigSchema>
export type Room = z.infer<typeof RoomSchema>
export type Gallery = z.infer<typeof GallerySchema>
