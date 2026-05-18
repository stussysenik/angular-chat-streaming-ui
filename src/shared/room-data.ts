import { Room, ChatMessage, ChatConfig } from './schemas'

// ── Pre-scripted demo conversations for each room ──
// Each is a simulated streaming experience for the gallery

export const ROOMS: Room[] = [
  { id: 'messaging', title: 'Messaging Canvas', description: 'Classic 1:1 chat with streaming text and typing indicators.', paradigm: 'streaming-chat' },
  { id: 'tool-call', title: 'Tool-Call Witness', description: 'Observe the model calling tools with inline results and loading states.', paradigm: 'generative-ui' },
  { id: 'slack-thread', title: 'Slack-Style Thread', description: 'Threaded conversations with reply layers and channel sidebar.', paradigm: 'threaded-chat' },
  { id: 'chameleon', title: 'AI Chameleon', description: 'The AI morphs its persona mid-conversation — UI shifts with it.', paradigm: 'adaptive-agent' },
  { id: 'headless', title: 'Headless Control Panel', description: 'Chat settings as pure data — temperature, model, system prompt.', paradigm: 'headless-ui' },
  { id: 'multi-agent', title: 'Multi-Agent Arena', description: 'Multiple AI agents respond in parallel with side-by-side comparison.', paradigm: 'multi-agent' },
]

// ── Messaging Canvas demo ──
export const MESSAGING_DEMO: ChatMessage[] = [
  { id: 'm1', role: 'user', content: 'What is generative UI?', timestamp: Date.now() },
  { id: 'm2', role: 'assistant', content: 'Generative UI is a paradigm where LLMs can go beyond text and generate actual user interface components. Instead of just describing the weather, the model can render an interactive weather widget.', timestamp: Date.now() },
  { id: 'm3', role: 'user', content: 'How does streaming fit in?', timestamp: Date.now() },
  { id: 'm4', role: 'assistant', content: 'Streaming is foundational — tokens arrive one by one via Server-Sent Events. The UI updates incrementally, creating a fluid typing effect rather than waiting for the full response. This makes interactions feel instant and alive.', timestamp: Date.now() },
]

// ── Tool-Call Witness demo ──
export const TOOL_CALL_DEMO: ChatMessage[] = [
  { id: 't1', role: 'user', content: 'What\'s the weather in San Francisco?', timestamp: Date.now() },
  { id: 't2', role: 'assistant', content: 'Let me check that for you.', timestamp: Date.now(),
    toolCalls: [
      { id: 'tc1', name: 'getWeather', input: { location: 'San Francisco' }, output: { temperature: 72, condition: 'Foggy', humidity: '65%' }, state: 'complete' },
      { id: 'tc2', name: 'getForecast', input: { location: 'San Francisco', days: 3 }, output: { forecast: [{ day: 'Mon', temp: 68 }, { day: 'Tue', temp: 74 }, { day: 'Wed', temp: 70 }] }, state: 'complete' },
    ],
  },
  { id: 't3', role: 'assistant', content: 'Currently 72°F and foggy in SF. The 3-day forecast shows clearing by Tuesday.', timestamp: Date.now() },
]

// ── Slack Thread demo ──
export const SLACK_THREAD_DEMO: ChatMessage[] = [
  { id: 's1', role: 'user', content: 'Hey team, can we deploy the new streaming feature?', timestamp: Date.now() - 300000 },
  { id: 's2', role: 'assistant', content: 'All tests passing. The streaming pipeline handles 10k concurrent connections. Ready when you are.', timestamp: Date.now() - 240000 },
  { id: 's3', role: 'user', content: 'What about the tool-call rendering?', timestamp: Date.now() - 180000 },
  { id: 's4', role: 'assistant', content: 'Tool calls stream their input/output deltas in real-time. The UI shows a loading skeleton during execution and renders a card widget once complete.', timestamp: Date.now() - 120000 },
]

// ── AI Chameleon demo ──
export const CHAMELEON_DEMO: ChatMessage[] = [
  { id: 'c1', role: 'user', content: 'I need help debugging this React component.', timestamp: Date.now() },
  { id: 'c2', role: 'assistant', content: '[mode: techie] Alright. Check your dependency array — React 19 strict mode catches stale closures. Drop the component and I\'ll review the effect cleanup.', timestamp: Date.now() },
  { id: 'c3', role: 'user', content: 'I want to explain this to my manager in simple terms.', timestamp: Date.now() },
  { id: 'c4', role: 'assistant', content: '[mode: executive] The component was holding onto old data after updates. We added a cleanup step that runs whenever the data changes, keeping everything in sync.', timestamp: Date.now() },
]

// ── Headless Control demo (config + one message to show effect) ──
export const HEADLESS_DEMO: ChatMessage[] = [
  { id: 'h1', role: 'user', content: 'Write a haiku about streaming.', timestamp: Date.now() },
  { id: 'h2', role: 'assistant', content: 'Tokens drift like snow\nEach word painted on the void\nSilence waits its turn', timestamp: Date.now() },
]

export const HEADLESS_CONFIG: ChatConfig = {
  temperature: 0.9,
  model: 'claude-sonnet-4.5',
  systemPrompt: 'You are a poetic assistant. Respond concisely.',
  maxTokens: 256,
}

// ── Multi-Agent Arena demo ──
export const MULTI_AGENT_DEMO: ChatMessage[] = [
  { id: 'a1', role: 'user', content: 'What\'s the best approach for state management in 2026?', timestamp: Date.now() },
  { id: 'a2', role: 'assistant', content: '[Agent A — Signals]: Use fine-grained signals (Angular signals, Preact signals). They\'re compiled away, zero-runtime-cost reactivity. No prop drilling, no context, just a pointer to a value that auto-subscribes. Frameworks are converging here.', timestamp: Date.now() },
  { id: 'a3', role: 'assistant', content: '[Agent B — Effect.ts]: Model state as pure algebraic effects. Your entire app state lives in Effect<Requirements, Error, State>. Compose state transitions as pipelines. Testable without mocks because dependencies are explicit.', timestamp: Date.now() },
]
