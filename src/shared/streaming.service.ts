import { Injectable, signal, computed } from '@angular/core'
import { Subject } from 'rxjs'
import { Effect } from 'effect'
import { ChatMessage, ChatConfig, StreamEvent } from './schemas'
import { ROOMS, MESSAGING_DEMO, TOOL_CALL_DEMO, SLACK_THREAD_DEMO, CHAMELEON_DEMO, HEADLESS_DEMO, HEADLESS_CONFIG, MULTI_AGENT_DEMO } from './room-data'

@Injectable({ providedIn: 'root' })
export class GalleryStore {
  readonly rooms = signal(ROOMS)
  readonly activeIndex = signal(0)
  readonly messages = signal<ChatMessage[]>([])
  readonly config = signal<ChatConfig>({ ...HEADLESS_CONFIG })
  readonly streamState = signal<'idle' | 'streaming' | 'complete'>('idle')

  readonly currentRoom = computed(() => this.rooms()[this.activeIndex()])
  readonly roomCount = computed(() => this.rooms().length)
  readonly canGoPrev = computed(() => this.activeIndex() > 0)
  readonly canGoNext = computed(() => this.activeIndex() < this.roomCount() - 1)

  private roomDemos: Record<string, ChatMessage[]> = {
    messaging: MESSAGING_DEMO, 'tool-call': TOOL_CALL_DEMO,
    'slack-thread': SLACK_THREAD_DEMO, chameleon: CHAMELEON_DEMO,
    headless: HEADLESS_DEMO, 'multi-agent': MULTI_AGENT_DEMO,
  }

  initializeGallery() {
    this.loadRoom(this.rooms()[0].id)
  }

  navigate(dir: -1 | 1) {
    const count = this.roomCount()
    const next = ((this.activeIndex() + dir) % count + count) % count
    this.activeIndex.set(next)
    this.loadRoom(this.rooms()[next].id)
  }

  navigateTo(index: number) {
    if (index >= 0 && index < this.roomCount()) {
      this.activeIndex.set(index)
      this.loadRoom(this.rooms()[index].id)
    }
  }

  private loadRoom(roomId: string) {
    this.streamState.set('idle')
    this.messages.set(this.roomDemos[roomId] ?? [])
  }
}

@Injectable({ providedIn: 'root' })
export class StreamingService {
  readonly events$ = new Subject<StreamEvent>()

  streamMessage(messageId: string, content: string, delayMs = 25) {
    const events = this.events$
    events.next({ type: 'text-delta', content: '', messageId })

    Effect.runPromise(
      Effect.gen(function* () {
        for (const ch of content) {
          yield* Effect.sleep(delayMs)
          events.next({ type: 'text-delta', content: ch, messageId })
        }
        yield* Effect.sleep(100)
        events.next({ type: 'done', messageId, finishReason: 'stop' })
      })
    )
  }

  streamToolCalls(messageId: string, toolCalls: NonNullable<ChatMessage['toolCalls']>) {
    const events = this.events$
    Effect.runPromise(
      Effect.gen(function* () {
        for (const tc of toolCalls) {
          yield* Effect.sleep(300)
          events.next({ type: 'tool-call-start', toolCallId: tc.id, toolName: tc.name, input: tc.input })
          if (tc.output) {
            yield* Effect.sleep(500)
            const outStr = JSON.stringify(tc.output, null, 2)
            for (const ch of outStr) {
              yield* Effect.sleep(12)
              events.next({ type: 'tool-call-delta', toolCallId: tc.id, content: ch })
            }
            yield* Effect.sleep(100)
            events.next({ type: 'tool-result', toolCallId: tc.id, toolName: tc.name, output: tc.output })
          }
        }
      })
    )
  }
}
