import { Component, inject } from '@angular/core'
import { GalleryStore } from '../shared/streaming.service'
import { MessagingCanvasComponent } from '../rooms/messaging-canvas.component'
import { ToolCallWitnessComponent } from '../rooms/tool-call-witness.component'
import { SlackThreadComponent } from '../rooms/slack-thread.component'
import { AiChameleonComponent } from '../rooms/ai-chameleon.component'
import { HeadlessControlComponent } from '../rooms/headless-control.component'
import { MultiAgentArenaComponent } from '../rooms/multi-agent-arena.component'

@Component({
  selector: 'app-room-view',
  standalone: true,
  imports: [
    MessagingCanvasComponent, ToolCallWitnessComponent, SlackThreadComponent,
    AiChameleonComponent, HeadlessControlComponent, MultiAgentArenaComponent,
  ],
  template: `
    <section class="room-view">
      <div class="badge">
        <span class="tag">{{ store.currentRoom()?.paradigm }}</span>
        <h2>{{ store.currentRoom()?.title }}</h2>
        <p>{{ store.currentRoom()?.description }}</p>
      </div>
      <div class="stage">
        @switch (store.currentRoom()?.id) {
          @case ('messaging') { <app-messaging-canvas /> }
          @case ('tool-call') { <app-tool-call-witness /> }
          @case ('slack-thread') { <app-slack-thread /> }
          @case ('chameleon') { <app-ai-chameleon /> }
          @case ('headless') { <app-headless-control /> }
          @case ('multi-agent') { <app-multi-agent-arena /> }
          @default { <div class="empty">Navigate to a room</div> }
        }
      </div>
    </section>
  `,
  styles: [`
    .room-view { flex: 1; display: flex; flex-direction: column; overflow: hidden; }
    .badge {
      display: flex; align-items: baseline; gap: 12px;
      padding: 12px 24px; background: var(--bg-surface);
      border-bottom: 1px solid var(--border); flex-shrink: 0;
    }
    .tag {
      font-size: 10px; font-weight: 600; text-transform: uppercase; letter-spacing: 0.5px;
      padding: 2px 8px; border-radius: 12px;
      background: var(--accent-light); color: var(--accent);
      white-space: nowrap;
    }
    h2 { font-size: 14px; font-weight: 600; color: var(--text-primary); margin: 0; }
    p { font-size: 12px; color: var(--text-secondary); margin: 0; }
    .stage { flex: 1; overflow: hidden; display: flex; }
    .empty { margin: auto; color: var(--text-tertiary); font-size: 13px; }
  `],
})
export class RoomViewComponent {
  readonly store = inject(GalleryStore)
}
