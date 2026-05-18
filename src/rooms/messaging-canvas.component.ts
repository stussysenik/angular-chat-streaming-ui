import { Component, inject, OnInit } from '@angular/core'
import { GalleryStore, StreamingService } from '../shared/streaming.service'

@Component({
  selector: 'app-messaging-canvas',
  standalone: true,
  template: `
    <div class="canvas">
      <div class="messages">
        @for (msg of store.messages(); track msg.id; let last = $last) {
          <div class="msg-row" [class.user]="msg.role === 'user'">
            @if (msg.role !== 'user') {
              <div class="avatar ai-avatar">AI</div>
            }
            <div class="bubble" [class.user]="msg.role === 'user'" [class.streaming]="last && msg.id === streamingMsgId && isStreaming">
              <p>{{ msg.content }}</p>
              @if (last && msg.id === streamingMsgId && isStreaming) {
                <span class="cursor">|</span>
              }
            </div>
            @if (msg.role === 'user') {
              <div class="avatar user-avatar">U</div>
            }
          </div>
        }
      </div>
      <div class="composer">
        <div class="input-wrap">
          <input type="text" placeholder="Type a message..." readonly value="What is generative UI?" />
          <button class="send-btn" disabled>
            <svg width="16" height="16" viewBox="0 0 16 16" fill="none"><path d="M2 8l12-6-6 12-2-6-4-0z" stroke="currentColor" stroke-width="1.5" stroke-linejoin="round"/></svg>
          </button>
        </div>
      </div>
    </div>
  `,
  styles: [`
    .canvas { display: flex; flex-direction: column; height: 100%; background: var(--bg-primary); }
    .messages { flex: 1; overflow-y: auto; padding: 24px; display: flex; flex-direction: column; gap: 16px; }
    .msg-row { display: flex; gap: 10px; align-items: flex-end; max-width: 85%; }
    .msg-row.user { align-self: flex-end; flex-direction: row-reverse; }
    .avatar {
      width: 28px; height: 28px; border-radius: var(--radius-sm); display: flex; align-items: center;
      justify-content: center; font-size: 10px; font-weight: 700; flex-shrink: 0;
    }
    .user-avatar { background: var(--accent-light); color: var(--accent); }
    .ai-avatar { background: var(--bg-hover); color: var(--text-secondary); }
    .bubble {
      padding: 10px 14px; border-radius: var(--radius-lg); font-size: 13px; line-height: 1.5;
      background: var(--bg-surface); border: 1px solid var(--border);
      box-shadow: var(--shadow-sm);
    }
    .bubble.user { background: var(--accent); color: var(--accent-foreground); border-color: var(--accent); }
    .bubble.streaming { border-color: var(--accent-muted); }
    .bubble p { margin: 0; white-space: pre-wrap; }
    .cursor { color: var(--accent); animation: blink 1s ease infinite; font-weight: 700; }
    @keyframes blink { 0%, 100% { opacity: 1; } 50% { opacity: 0; } }
    .composer { padding: 14px 24px; background: var(--bg-surface); border-top: 1px solid var(--border); }
    .input-wrap {
      display: flex; gap: 8px; align-items: center;
      padding: 4px; background: var(--bg-primary); border: 1px solid var(--border);
      border-radius: var(--radius-lg); transition: border-color 0.15s;
    }
    .input-wrap:focus-within { border-color: var(--accent); box-shadow: 0 0 0 3px var(--accent-light); }
    .input-wrap input {
      flex: 1; border: none; background: transparent; padding: 8px 12px;
      font-size: 13px; color: var(--text-primary); outline: none; font-family: var(--font-sans);
    }
    .input-wrap input::placeholder { color: var(--text-tertiary); }
    .send-btn {
      width: 32px; height: 32px; border-radius: var(--radius-sm); border: none;
      background: var(--bg-active); color: var(--text-tertiary); cursor: pointer;
      display: flex; align-items: center; justify-content: center; flex-shrink: 0;
    }
  `],
})
export class MessagingCanvasComponent implements OnInit {
  readonly store = inject(GalleryStore)
  readonly streamer = inject(StreamingService)

  streamingMsgId = ''
  isStreaming = false

  ngOnInit() {
    const demos = this.store.messages()
    if (demos.length === 0) return
    const last = demos[demos.length - 1]
    this.streamingMsgId = last.id
    this.isStreaming = true
    this.streamer.streamMessage(last.id, last.content)
    this.streamer.events$.subscribe(e => {
      if (e.type === 'done' && e.messageId === this.streamingMsgId) this.isStreaming = false
    })
  }
}
