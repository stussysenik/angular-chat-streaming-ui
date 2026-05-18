import { Component, inject, signal } from '@angular/core'
import { GalleryStore } from '../shared/streaming.service'

const AGENTS = [
  { id: 'a', name: 'Signals Advocate', color: '#2563eb', bg: '#eff6ff', model: 'Angular Signals' },
  { id: 'b', name: 'Effect.ts Purist', color: '#7c3aed', bg: '#f5f3ff', model: 'Effect.ts' },
] as const

@Component({
  selector: 'app-multi-agent-arena',
  standalone: true,
  template: `
    <div class="arena">
      <div class="arena-head">
        @for (agent of agents; track agent.id) {
          <div class="agent-tab" [style.--a-color]="agent.color" [style.--a-bg]="agent.bg">
            <span class="dot" [style.background]="agent.color"></span>
            <span class="agent-name">{{ agent.name }}</span>
            <span class="agent-model">{{ agent.model }}</span>
          </div>
        }
      </div>
      <div class="arena-body">
        <div class="question-card">
          <span class="q-badge">Q</span>
          <p>{{ store.messages()[0]?.content }}</p>
        </div>
        <div class="responses">
          @for (agent of agents; track agent.id) {
            <article class="card" [style.--a-color]="agent.color" [style.--a-bg]="agent.bg">
              <header class="card-hd" [style.color]="agent.color">{{ agent.name }}</header>
              <div class="card-bd"><p>{{ getResponse(agent.id) }}</p></div>
              <footer class="card-ft">
                <span>{{ getResponse(agent.id)?.length ?? 0 }} chars</span>
                <span class="token-icon">&#9670;</span>
              </footer>
            </article>
          }
        </div>
        @if (diffVisible()) {
          <div class="diff">
            <div class="diff-head">Side-by-Side Comparison</div>
            <div class="diff-cols">
              @for (agent of agents; track agent.id) {
                <div class="diff-col" [style.--a-color]="agent.color">
                  <pre>{{ getResponse(agent.id) }}</pre>
                </div>
              }
            </div>
          </div>
        }
      </div>
      <div class="arena-ft">
        <button class="act-btn" (click)="diffVisible.set(!diffVisible())">
          {{ diffVisible() ? 'Hide Comparison' : 'Compare Responses' }}
        </button>
      </div>
    </div>
  `,
  styles: [`
    .arena { display: flex; flex-direction: column; height: 100%; background: var(--bg-primary); }
    .arena-head { display: flex; background: var(--bg-surface); border-bottom: 1px solid var(--border); }
    .agent-tab {
      flex: 1; padding: 10px 16px; display: flex; align-items: center; gap: 8px;
      border-bottom: 2px solid var(--a-color);
    }
    .dot { width: 8px; height: 8px; border-radius: 50%; flex-shrink: 0; }
    .agent-name { font-size: 12px; font-weight: 600; color: var(--a-color); }
    .agent-model { margin-left: auto; font-size: 10px; color: var(--text-tertiary); }
    .arena-body { flex: 1; overflow-y: auto; padding: 20px; display: flex; flex-direction: column; gap: 18px; }
    .question-card {
      display: flex; gap: 12px; padding: 14px; background: var(--bg-surface);
      border-radius: var(--radius-lg); border: 1px solid var(--border); box-shadow: var(--shadow-sm);
    }
    .q-badge {
      width: 28px; height: 28px; border-radius: var(--radius-sm); display: flex; align-items: center;
      justify-content: center; font-size: 13px; font-weight: 700; flex-shrink: 0;
      background: var(--accent-light); color: var(--accent);
    }
    .question-card p { margin: 0; font-size: 13px; line-height: 1.5; }
    .responses { display: grid; grid-template-columns: 1fr 1fr; gap: 14px; }
    .card {
      border: 1px solid var(--border); border-radius: var(--radius-lg);
      overflow: hidden; box-shadow: var(--shadow-sm); background: var(--bg-surface);
    }
    .card-hd {
      padding: 8px 14px; font-size: 11px; font-weight: 600; background: var(--a-bg);
      border-bottom: 1px solid var(--border);
    }
    .card-bd { padding: 12px 14px; }
    .card-bd p { margin: 0; font-size: 12px; line-height: 1.6; color: var(--text-primary); }
    .card-ft {
      padding: 6px 14px; border-top: 1px solid var(--border); display: flex;
      justify-content: space-between; font-size: 10px; color: var(--text-tertiary);
    }
    .token-icon { color: var(--a-color); }
    .diff { margin-top: 6px; }
    .diff-head {
      padding: 8px 14px; font-size: 11px; font-weight: 600; color: var(--text-secondary);
      background: var(--bg-surface); border: 1px solid var(--border); border-radius: var(--radius-md) var(--radius-md) 0 0;
    }
    .diff-cols { display: grid; grid-template-columns: 1fr 1fr; }
    .diff-col {
      border: 1px solid var(--border); border-top: none; padding: 12px 14px;
      background: var(--bg-code);
    }
    .diff-col:first-child { border-right: none; }
    .diff-col pre {
      margin: 0; font-size: 11px; line-height: 1.6; color: var(--text-primary);
      font-family: var(--font-mono); white-space: pre-wrap;
    }
    .arena-ft {
      padding: 10px 20px; background: var(--bg-surface); border-top: 1px solid var(--border);
      display: flex; gap: 8px;
    }
    .act-btn {
      padding: 6px 14px; border-radius: var(--radius-sm); border: 1px solid var(--border);
      background: var(--bg-surface); color: var(--text-secondary); cursor: pointer;
      font-size: 12px; font-weight: 500; font-family: var(--font-sans); transition: all 0.15s;
    }
    .act-btn:hover { background: var(--bg-hover); color: var(--text-primary); }
  `],
})
export class MultiAgentArenaComponent {
  readonly store = inject(GalleryStore)
  readonly agents = AGENTS
  readonly diffVisible = signal(false)

  getResponse(agentId: string): string {
    const msgs = this.store.messages()
    const idx = agentId === 'a' ? 1 : 2
    return msgs[idx]?.content ?? ''
  }
}
