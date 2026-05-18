import { Component, inject } from '@angular/core'
import { DatePipe } from '@angular/common'
import { GalleryStore } from '../shared/streaming.service'

@Component({
  selector: 'app-slack-thread',
  standalone: true,
  imports: [DatePipe],
  template: `
    <div class="slack">
      <aside class="sidebar">
        <div class="sidebar-header">Channels</div>
        <nav class="channel-list">
          <button class="channel active"># streaming-feature</button>
          <button class="channel"># frontend</button>
          <button class="channel"># ai-integration</button>
          <button class="channel"># deployments</button>
          <button class="channel"># design-system</button>
        </nav>
        <div class="sidebar-section">
          <div class="sidebar-header">Direct Messages</div>
          <button class="dm">AI Assistant</button>
          <button class="dm">john.doe</button>
        </div>
      </aside>
      <div class="main">
        <div class="main-header">
          <span class="channel-title"># streaming-feature</span>
          <span class="member-count">2 members</span>
        </div>
        <div class="thread-pane">
          @for (msg of store.messages(); track msg.id) {
            <div class="thread-msg" [class.reply]="msg.role === 'assistant'">
              <div class="thread-avatar" [class.user]="msg.role === 'user'">{{ msg.role === 'user' ? 'JD' : 'AI' }}</div>
              <div class="thread-body">
                <div class="thread-meta">
                  <strong>{{ msg.role === 'user' ? 'John Doe' : 'AI Assistant' }}</strong>
                  <time>{{ msg.timestamp | date:'shortTime' }}</time>
                </div>
                <p class="thread-content">{{ msg.content }}</p>
                @if (msg.role === 'user') {
                  <button class="reply-hint">{{ store.messages().length - 1 }} replies &#8594;</button>
                }
              </div>
            </div>
          }
        </div>
        <div class="composer">
          <div class="composer-input">
            <input type="text" placeholder="Reply to thread..." readonly value="Ready to deploy?" />
            <button class="composer-btn" disabled>Send</button>
          </div>
        </div>
      </div>
    </div>
  `,
  styles: [`
    .slack { display: flex; height: 100%; background: var(--bg-primary); }
    .sidebar {
      width: 200px; background: var(--bg-surface); border-right: 1px solid var(--border);
      padding: 12px 0; display: flex; flex-direction: column; gap: 4px; flex-shrink: 0;
    }
    .sidebar-header { padding: 0 16px 8px; font-size: 11px; font-weight: 600; color: var(--text-secondary); text-transform: uppercase; letter-spacing: 0.5px; }
    .sidebar-section { margin-top: 12px; }
    .channel-list { display: flex; flex-direction: column; gap: 1px; }
    .channel, .dm {
      width: 100%; text-align: left; padding: 5px 16px; font-size: 13px; border: none; background: transparent;
      color: var(--text-secondary); cursor: pointer; font-family: var(--font-sans);
    }
    .channel:hover, .dm:hover { background: var(--bg-hover); color: var(--text-primary); }
    .channel.active { color: var(--accent); font-weight: 500; background: var(--accent-light); }
    .main { flex: 1; display: flex; flex-direction: column; }
    .main-header {
      display: flex; align-items: center; justify-content: space-between;
      padding: 10px 20px; background: var(--bg-surface); border-bottom: 1px solid var(--border);
    }
    .channel-title { font-size: 14px; font-weight: 600; color: var(--text-primary); }
    .member-count { font-size: 11px; color: var(--text-tertiary); }
    .thread-pane { flex: 1; overflow-y: auto; padding: 20px; display: flex; flex-direction: column; gap: 16px; }
    .thread-msg { display: flex; gap: 10px; }
    .thread-msg.reply { margin-left: 20px; padding-left: 12px; border-left: 2px solid var(--border); }
    .thread-avatar {
      width: 30px; height: 30px; border-radius: var(--radius-sm); display: flex; align-items: center;
      justify-content: center; font-size: 10px; font-weight: 700; flex-shrink: 0;
      background: var(--bg-hover); color: var(--text-secondary);
    }
    .thread-avatar.user { background: var(--accent-light); color: var(--accent); }
    .thread-body { flex: 1; min-width: 0; }
    .thread-meta { display: flex; gap: 8px; align-items: baseline; margin-bottom: 3px; }
    .thread-meta strong { font-size: 12px; color: var(--text-primary); font-weight: 600; }
    time { font-size: 11px; color: var(--text-tertiary); }
    .thread-content { font-size: 13px; color: var(--text-primary); line-height: 1.5; margin: 0; }
    .reply-hint {
      margin-top: 6px; font-size: 11px; color: var(--accent); background: none; border: none;
      cursor: pointer; padding: 0; font-family: var(--font-sans); font-weight: 500;
    }
    .composer { padding: 12px 20px; background: var(--bg-surface); border-top: 1px solid var(--border); }
    .composer-input {
      display: flex; gap: 8px; padding: 4px 4px 4px 12px; background: var(--bg-primary);
      border: 1px solid var(--border); border-radius: var(--radius-md);
    }
    .composer-input input {
      flex: 1; border: none; background: transparent; padding: 6px 0;
      font-size: 13px; color: var(--text-primary); outline: none; font-family: var(--font-sans);
    }
    .composer-btn {
      padding: 6px 14px; border-radius: var(--radius-sm); border: none;
      background: var(--accent); color: var(--accent-foreground); cursor: pointer;
      font-size: 12px; font-weight: 500; font-family: var(--font-sans);
    }
    .composer-btn:disabled { opacity: 0.4; }
  `],
})
export class SlackThreadComponent {
  readonly store = inject(GalleryStore)
}
