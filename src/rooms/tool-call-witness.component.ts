import { Component, inject, OnInit, signal } from '@angular/core'
import { GalleryStore, StreamingService } from '../shared/streaming.service'

@Component({
  selector: 'app-tool-call-witness',
  standalone: true,
  template: `
    <div class="witness">
      <div class="messages">
        @for (msg of store.messages(); track msg.id) {
          <div class="msg-row" [class.user]="msg.role === 'user'">
            @if (msg.role !== 'user') { <div class="avatar ai">AI</div> }
            <div class="content">
              <div class="bubble" [class.user]="msg.role === 'user'">
                <p>{{ msg.content }}</p>
                @if (msg.toolCalls) {
                  <div class="tools">
                    @for (tc of msg.toolCalls; track tc.id) {
                      <div class="tool" [class.open]="expanded() === tc.id">
                        <button class="tool-trigger" (click)="toggle(tc.id)" [attr.aria-expanded]="expanded() === tc.id">
                          <span class="tool-icon">&#9881;</span>
                          <code class="tool-name">{{ tc.name }}</code>
                          <span class="tool-state" [class]="tc.state">{{ tc.state }}</span>
                          <svg class="chevron" width="12" height="12" viewBox="0 0 12 12" fill="none"><path d="M4 5l2 2 2-2" stroke="currentColor" stroke-width="1.5" stroke-linecap="round"/></svg>
                        </button>
                        @if (expanded() === tc.id) {
                          <div class="tool-body">
                            <div class="tool-section">
                              <span class="label">Input</span>
                              <pre class="code">{{ tc.input | json }}</pre>
                            </div>
                            @if (tc.output) {
                              <div class="tool-section">
                                <span class="label">Output</span>
                                <pre class="code">{{ tc.output | json }}</pre>
                              </div>
                            }
                          </div>
                        }
                      </div>
                    }
                  </div>
                }
              </div>
            </div>
            @if (msg.role === 'user') { <div class="avatar user">U</div> }
          </div>
        }
      </div>
    </div>
  `,
  styles: [`
    .witness { display: flex; flex-direction: column; height: 100%; background: var(--bg-primary); }
    .messages { flex: 1; overflow-y: auto; padding: 24px; display: flex; flex-direction: column; gap: 16px; }
    .msg-row { display: flex; gap: 10px; max-width: 85%; }
    .msg-row.user { align-self: flex-end; flex-direction: row-reverse; }
    .avatar {
      width: 28px; height: 28px; border-radius: var(--radius-sm); display: flex; align-items: center;
      justify-content: center; font-size: 10px; font-weight: 700; flex-shrink: 0;
    }
    .avatar.user { background: var(--accent-light); color: var(--accent); }
    .avatar.ai { background: var(--bg-hover); color: var(--text-secondary); }
    .content { flex: 1; min-width: 0; }
    .bubble {
      padding: 10px 14px; border-radius: var(--radius-lg); font-size: 13px; line-height: 1.5;
      background: var(--bg-surface); border: 1px solid var(--border); box-shadow: var(--shadow-sm);
    }
    .bubble.user { background: var(--accent); color: var(--accent-foreground); border-color: var(--accent); }
    .bubble p { margin: 0; }
    .tools { margin-top: 10px; display: flex; flex-direction: column; gap: 6px; }
    .tool { border: 1px solid var(--border); border-radius: var(--radius-md); overflow: hidden; }
    .tool.open { border-color: var(--purple); }
    .tool-trigger {
      width: 100%; display: flex; align-items: center; gap: 8px;
      padding: 8px 12px; background: var(--bg-primary); border: none; cursor: pointer;
      font-size: 12px; font-family: var(--font-sans); transition: background 0.1s;
    }
    .tool-trigger:hover { background: var(--bg-hover); }
    .tool-icon { font-size: 13px; }
    .tool-name { color: var(--purple); font-weight: 600; font-size: 12px; }
    .tool-state {
      margin-left: auto; font-size: 10px; font-weight: 600; padding: 2px 8px; border-radius: 10px;
      background: var(--success-bg); color: var(--success); text-transform: capitalize;
    }
    .tool-state.error { background: var(--error-bg); color: var(--error); }
    .chevron { color: var(--text-tertiary); margin-left: 4px; transition: transform 0.2s; flex-shrink: 0; }
    .tool.open .chevron { transform: rotate(180deg); }
    .tool-body { padding: 0 12px 12px; background: var(--bg-primary); }
    .tool-section { margin-top: 8px; }
    .label {
      font-size: 10px; font-weight: 600; color: var(--text-tertiary);
      text-transform: uppercase; letter-spacing: 0.5px; margin-bottom: 4px;
    }
    .code {
      margin: 0; padding: 8px 10px; background: var(--bg-code); border: 1px solid var(--border);
      border-radius: var(--radius-sm); font-size: 11px; font-family: var(--font-mono);
      color: var(--text-primary); overflow-x: auto; white-space: pre-wrap; word-break: break-word;
    }
  `],
})
export class ToolCallWitnessComponent implements OnInit {
  readonly store = inject(GalleryStore)
  readonly streamer = inject(StreamingService)
  readonly expanded = signal<string | null>(null)

  toggle(id: string) {
    this.expanded.set(this.expanded() === id ? null : id)
  }

  ngOnInit() {
    const msgs = this.store.messages()
    const last = msgs[msgs.length - 1]
    if (last?.toolCalls) this.streamer.streamToolCalls(last.id, last.toolCalls)
  }
}
