import { Component, inject } from '@angular/core'
import { GalleryStore } from '../shared/streaming.service'

@Component({
  selector: 'app-gallery-nav',
  standalone: true,
  template: `
    <nav class="nav" role="navigation" aria-label="Gallery rooms">
      <button class="arrow" [disabled]="!store.canGoPrev()" (click)="store.navigate(-1)" aria-label="Previous room">
        <svg width="16" height="16" viewBox="0 0 16 16" fill="none"><path d="M10 4L6 8l4 4" stroke="currentColor" stroke-width="1.5" stroke-linecap="round"/></svg>
      </button>
      <div class="track">
        @for (room of store.rooms(); track room.id; let i = $index) {
          <button
            class="dot"
            [class.active]="i === store.activeIndex()"
            (click)="store.navigateTo(i)"
            [attr.aria-label]="room.title + ' — ' + room.paradigm"
            [attr.aria-current]="i === store.activeIndex() ? 'step' : undefined"
          >
            <span class="dot-inner">{{ i + 1 }}</span>
            <span class="dot-label">{{ room.id }}</span>
          </button>
        }
      </div>
      <button class="arrow" [disabled]="!store.canGoNext()" (click)="store.navigate(1)" aria-label="Next room">
        <svg width="16" height="16" viewBox="0 0 16 16" fill="none"><path d="M6 4l4 4-4 4" stroke="currentColor" stroke-width="1.5" stroke-linecap="round"/></svg>
      </button>
    </nav>
  `,
  styles: [`
    .nav {
      display: flex; align-items: center; justify-content: center; gap: 16px;
      padding: 12px 24px; background: var(--bg-surface); border-top: 1px solid var(--border);
      flex-shrink: 0;
    }
    .arrow {
      width: 32px; height: 32px; border-radius: var(--radius-sm); border: 1px solid var(--border);
      background: var(--bg-surface); color: var(--text-secondary); cursor: pointer;
      display: flex; align-items: center; justify-content: center; transition: all 0.15s;
    }
    .arrow:hover:not(:disabled) { background: var(--bg-hover); color: var(--text-primary); }
    .arrow:disabled { opacity: 0.3; cursor: not-allowed; }
    .track { display: flex; gap: 4px; }
    .dot {
      display: flex; flex-direction: column; align-items: center; gap: 4px;
      padding: 6px 14px; border-radius: var(--radius-md); border: 1px solid transparent;
      background: transparent; cursor: pointer; transition: all 0.15s;
      font-family: var(--font-sans);
    }
    .dot:hover:not(.active) { background: var(--bg-hover); }
    .dot.active { background: var(--accent-light); border-color: var(--accent-muted); }
    .dot-inner {
      width: 24px; height: 24px; border-radius: 50%; display: flex;
      align-items: center; justify-content: center; font-size: 11px; font-weight: 600;
      background: var(--bg-hover); color: var(--text-secondary); transition: all 0.15s;
    }
    .dot.active .dot-inner { background: var(--accent); color: var(--accent-foreground); }
    .dot-label {
      font-size: 10px; color: var(--text-tertiary); text-transform: capitalize; white-space: nowrap;
      display: none;
    }
    .dot.active .dot-label { color: var(--accent); }
    @media (min-width: 640px) { .dot-label { display: block; } }
  `],
})
export class GalleryNavComponent {
  readonly store = inject(GalleryStore)
}
