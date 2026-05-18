import { Component, inject, signal } from '@angular/core'
import { GalleryStore } from '../shared/streaming.service'

type Persona = 'techie' | 'executive' | 'creative'

const PERSONAS: Record<Persona, { label: string; emoji: string; color: string; bg: string; border: string }> = {
  techie:   { label: 'Techie',   emoji: '💻', color: '#2563eb', bg: '#eff6ff', border: '#bfdbfe' },
  executive:{ label: 'Executive',emoji: '👔', color: '#7c3aed', bg: '#f5f3ff', border: '#ddd6fe' },
  creative: { label: 'Creative', emoji: '🎨', color: '#d946ef', bg: '#fdf4ff', border: '#f5d0fe' },
}

@Component({
  selector: 'app-ai-chameleon',
  standalone: true,
  template: `
    <div class="chameleon" [style.--p-color]="PERSONAS[activePersona()].color" [style.--p-bg]="PERSONAS[activePersona()].bg" [style.--p-border]="PERSONAS[activePersona()].border">
      <div class="persona-bar">
        <span class="persona-emoji">{{ PERSONAS[activePersona()].emoji }}</span>
        <div class="persona-info">
          <span class="persona-label">AI Mode: {{ PERSONAS[activePersona()].label }}</span>
          <span class="persona-hint">The AI adapts its tone and vocabulary</span>
        </div>
        <div class="persona-switcher">
          @for (p of personaList; track p) {
            <button
              class="persona-btn"
              [class.active]="p === activePersona()"
              [style.--btn-color]="PERSONAS[p].color"
              (click)="switchPersona(p)"
              [attr.aria-label]="'Switch to ' + PERSONAS[p].label + ' mode'"
            >{{ PERSONAS[p].emoji }}</button>
          }
        </div>
      </div>
      <div class="messages">
        @for (msg of store.messages(); track msg.id) {
          <div class="msg" [class.user]="msg.role === 'user'">
            @if (msg.role === 'user') {
              <div class="bubble user">{{ msg.content }}</div>
            }
            @if (msg.role === 'assistant') {
              <div class="ai-row">
                <div class="avatar" [style.background]="PERSONAS[activePersona()].border">
                  {{ PERSONAS[activePersona()].emoji }}
                </div>
                <div class="bubble ai">{{ msg.content }}</div>
              </div>
            }
          </div>
        }
      </div>
    </div>
  `,
  styles: [`
    .chameleon { display: flex; flex-direction: column; height: 100%; background: var(--bg-primary); }
    .persona-bar {
      display: flex; align-items: center; gap: 12px; padding: 12px 20px;
      background: var(--bg-surface); border-bottom: 2px solid var(--p-border);
      transition: border-color 0.3s; flex-shrink: 0;
    }
    .persona-emoji { font-size: 20px; }
    .persona-info { display: flex; flex-direction: column; gap: 1px; }
    .persona-label { font-size: 12px; font-weight: 600; color: var(--p-color); }
    .persona-hint { font-size: 10px; color: var(--text-tertiary); }
    .persona-switcher { display: flex; gap: 4px; margin-left: auto; }
    .persona-btn {
      width: 34px; height: 34px; border-radius: var(--radius-md); border: 1px solid var(--border);
      background: var(--bg-surface); cursor: pointer; font-size: 15px; display: flex;
      align-items: center; justify-content: center; transition: all 0.2s;
    }
    .persona-btn:hover { background: var(--bg-hover); }
    .persona-btn.active { border-color: var(--btn-color); background: var(--p-bg); box-shadow: 0 0 0 2px var(--p-border); }
    .messages { flex: 1; overflow-y: auto; padding: 24px; display: flex; flex-direction: column; gap: 16px; }
    .msg { display: flex; }
    .msg.user { justify-content: flex-end; }
    .ai-row { display: flex; gap: 10px; align-items: flex-end; max-width: 85%; }
    .avatar {
      width: 28px; height: 28px; border-radius: var(--radius-sm); display: flex; align-items: center;
      justify-content: center; font-size: 14px; flex-shrink: 0;
    }
    .bubble {
      max-width: 85%; padding: 10px 14px; border-radius: var(--radius-lg); font-size: 13px; line-height: 1.5;
      background: var(--bg-surface); border: 1px solid var(--border); box-shadow: var(--shadow-sm);
      white-space: pre-wrap;
    }
    .bubble.user { background: var(--accent); color: var(--accent-foreground); border-color: var(--accent); }
    .bubble.ai { border-left: 3px solid var(--p-color); }
  `],
})
export class AiChameleonComponent {
  readonly store = inject(GalleryStore)
  readonly PERSONAS = PERSONAS
  readonly personaList: Persona[] = ['techie', 'executive', 'creative']
  readonly activePersona = signal<Persona>('techie')

  switchPersona(p: Persona) { this.activePersona.set(p) }
}
