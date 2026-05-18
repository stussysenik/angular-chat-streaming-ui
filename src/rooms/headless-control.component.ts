import { Component, inject } from '@angular/core'
import { GalleryStore } from '../shared/streaming.service'
import { FormsModule } from '@angular/forms'

@Component({
  selector: 'app-headless-control',
  standalone: true,
  imports: [FormsModule],
  template: `
    <div class="headless">
      <aside class="panel">
        <h3>Chat Configuration</h3>
        <p class="desc">Every value is pure data — no opinionated styling.</p>
        <div class="field">
          <div class="field-header">
            <label>Temperature</label>
            <span class="value">{{ cfg.temperature.toFixed(1) }}</span>
          </div>
          <input type="range" min="0" max="2" step="0.1" [(ngModel)]="cfg.temperature" />
          <div class="range-labels"><span>Precise</span><span>Creative</span></div>
        </div>
        <div class="field">
          <label>Model</label>
          <select [(ngModel)]="cfg.model">
            <option value="claude-sonnet-4.5">Claude Sonnet 4.5</option>
            <option value="gpt-4o">GPT-4o</option>
            <option value="gemini-2.5-flash">Gemini 2.5 Flash</option>
            <option value="llama-4">Llama 4</option>
          </select>
        </div>
        <div class="field">
          <label>System Prompt</label>
          <textarea [(ngModel)]="cfg.systemPrompt" rows="4" placeholder="Set the AI's behavior..."></textarea>
        </div>
        <div class="field">
          <div class="field-header">
            <label>Max Tokens</label>
            <span class="value">{{ cfg.maxTokens }}</span>
          </div>
          <input type="range" min="64" max="32000" step="64" [(ngModel)]="cfg.maxTokens" />
        </div>
        <div class="field-actions">
          <button class="btn-reset" (click)="reset()">Reset Defaults</button>
        </div>
      </aside>
      <div class="preview">
        <div class="preview-bar">
          <span class="badge">Live Preview</span>
          <div class="config-chips">
            <span class="chip">temp={{ cfg.temperature }}</span>
            <span class="chip">model={{ cfg.model.split('-')[0] }}</span>
            <span class="chip">max={{ cfg.maxTokens }}</span>
          </div>
        </div>
        <div class="messages">
          @for (msg of store.messages(); track msg.id) {
            <div class="msg-row" [class.user]="msg.role === 'user'">
              @if (msg.role !== 'user') { <div class="avatar ai">AI</div> }
              <div class="bubble" [class.user]="msg.role === 'user'">
                @if (msg.role === 'assistant') {
                  <div class="sys-prompt-preview">{{ cfg.systemPrompt }}</div>
                }
                <p>{{ msg.content }}</p>
              </div>
              @if (msg.role === 'user') { <div class="avatar user">U</div> }
            </div>
          }
        </div>
      </div>
    </div>
  `,
  styles: [`
    .headless { display: flex; height: 100%; }
    .panel {
      width: 260px; background: var(--bg-surface); border-right: 1px solid var(--border);
      padding: 20px; display: flex; flex-direction: column; gap: 18px; overflow-y: auto; flex-shrink: 0;
    }
    h3 { font-size: 13px; font-weight: 600; color: var(--text-primary); margin: 0; }
    .desc { font-size: 11px; color: var(--text-tertiary); margin: -8px 0 0; }
    .field { display: flex; flex-direction: column; gap: 6px; }
    .field-header { display: flex; justify-content: space-between; align-items: center; }
    .field label { font-size: 11px; font-weight: 600; color: var(--text-secondary); text-transform: uppercase; letter-spacing: 0.3px; }
    .value { font-size: 12px; font-weight: 600; color: var(--accent); font-family: var(--font-mono); }
    input[type=range] { width: 100%; accent-color: var(--accent); height: 4px; }
    .range-labels { display: flex; justify-content: space-between; font-size: 10px; color: var(--text-tertiary); }
    select, textarea {
      background: var(--bg-primary); border: 1px solid var(--border); border-radius: var(--radius-sm);
      color: var(--text-primary); padding: 8px 10px; font-size: 12px; font-family: var(--font-sans);
      width: 100%; outline: none;
    }
    select:focus, textarea:focus { border-color: var(--accent); box-shadow: 0 0 0 2px var(--accent-light); }
    textarea { resize: vertical; min-height: 60px; }
    .field-actions { margin-top: 4px; }
    .btn-reset {
      width: 100%; padding: 7px; border-radius: var(--radius-sm); border: 1px solid var(--border);
      background: var(--bg-surface); color: var(--text-secondary); cursor: pointer;
      font-size: 11px; font-weight: 500; font-family: var(--font-sans); transition: all 0.15s;
    }
    .btn-reset:hover { background: var(--bg-hover); color: var(--text-primary); }
    .preview { flex: 1; display: flex; flex-direction: column; }
    .preview-bar {
      display: flex; align-items: center; gap: 10px; padding: 10px 20px;
      background: var(--bg-surface); border-bottom: 1px solid var(--border);
    }
    .badge { font-size: 11px; font-weight: 600; color: var(--text-secondary); }
    .config-chips { display: flex; gap: 6px; margin-left: auto; }
    .chip {
      font-size: 10px; padding: 2px 8px; border-radius: 10px; background: var(--bg-primary);
      color: var(--text-tertiary); font-family: var(--font-mono); border: 1px solid var(--border);
    }
    .messages { flex: 1; overflow-y: auto; padding: 20px; display: flex; flex-direction: column; gap: 14px; }
    .msg-row { display: flex; gap: 8px; max-width: 85%; }
    .msg-row.user { align-self: flex-end; flex-direction: row-reverse; }
    .avatar {
      width: 26px; height: 26px; border-radius: var(--radius-sm); display: flex; align-items: center;
      justify-content: center; font-size: 10px; font-weight: 700; flex-shrink: 0;
    }
    .avatar.user { background: var(--accent-light); color: var(--accent); }
    .avatar.ai { background: var(--bg-hover); color: var(--text-secondary); }
    .bubble {
      padding: 10px 14px; border-radius: var(--radius-lg); font-size: 13px; line-height: 1.5;
      background: var(--bg-surface); border: 1px solid var(--border); box-shadow: var(--shadow-sm);
    }
    .bubble.user { background: var(--accent); color: var(--accent-foreground); border-color: var(--accent); }
    .bubble p { margin: 0; }
    .sys-prompt-preview {
      font-size: 10px; color: var(--text-tertiary); margin-bottom: 6px; padding-bottom: 6px;
      border-bottom: 1px dashed var(--border); font-style: italic;
    }
  `],
})
export class HeadlessControlComponent {
  readonly store = inject(GalleryStore)
  cfg = { ...this.store.config() }
  readonly defaults = { ...this.store.config() }

  reset() { Object.assign(this.cfg, this.defaults) }
}
