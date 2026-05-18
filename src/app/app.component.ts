import { Component, HostListener, inject, OnInit } from '@angular/core'
import { GalleryStore } from '../shared/streaming.service'
import { GalleryNavComponent } from './gallery-nav.component'
import { RoomViewComponent } from './room-view.component'

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [GalleryNavComponent, RoomViewComponent],
  template: `
    <div class="shell">
      <header class="header">
        <div class="brand">
          <span class="logo">✦</span>
          <div>
            <h1>Streaming Chat Gallery</h1>
            <p class="subtitle">Generative UI Paradigm · Reference Gallery</p>
          </div>
        </div>
        <span class="hint">← → arrow keys to browse</span>
      </header>
      <app-room-view />
      <app-gallery-nav />
    </div>
  `,
  styles: [`
    .shell { height: 100vh; display: flex; flex-direction: column; background: var(--bg-primary); }
    .header {
      display: flex; align-items: center; justify-content: space-between;
      padding: 14px 24px; background: var(--bg-surface); border-bottom: 1px solid var(--border);
      flex-shrink: 0;
    }
    .brand { display: flex; align-items: center; gap: 12px; }
    .logo { font-size: 18px; }
    h1 { font-size: 15px; font-weight: 600; color: var(--text-primary); letter-spacing: -0.2px; }
    .subtitle { font-size: 12px; color: var(--text-secondary); }
    .hint { font-size: 11px; color: var(--text-tertiary); letter-spacing: 0.3px; }
  `],
})
export class AppComponent implements OnInit {
  readonly store = inject(GalleryStore)

  ngOnInit() {
    this.store.initializeGallery()
  }

  @HostListener('document:keydown', ['$event'])
  onKey(e: KeyboardEvent) {
    if (e.key === 'ArrowLeft' && !e.metaKey && !e.ctrlKey) this.store.navigate(-1)
    if (e.key === 'ArrowRight' && !e.metaKey && !e.ctrlKey) this.store.navigate(1)
  }
}
