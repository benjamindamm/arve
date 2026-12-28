import { Component, EventEmitter, Input, Output, signal } from '@angular/core'

@Component({
  selector: 'firma-approval',
  standalone: true,
  template: `
    <button type="button" [disabled]="locked" [attr.aria-pressed]="selected()" (click)="toggle()">
      {{ selected() ? 'Freigabe zurücknehmen' : label }}
    </button>
    <p role="status">{{ locked ? 'Prüfung offen' : selected() ? 'Freigegeben' : 'Bereit zur Freigabe' }}</p>
  `,
  styles: [
    `
      :host {
        display: block;
        font: 16px/1.45 system-ui;
      }
      button {
        min-height: 46px;
        padding: 0.7rem 1.1rem;
        font: inherit;
        font-weight: 600;
        border: 0;
        border-radius: 9px;
        background: #185346;
        color: white;
        cursor: pointer;
      }
      button:focus-visible {
        outline: 3px solid #275ac4;
        outline-offset: 4px;
      }
      button[aria-pressed='true'] {
        background: #183450;
      }
      button:disabled {
        cursor: not-allowed;
        background: #e2e8e5;
        color: #3d4e48;
      }
      p {
        font-size: 0.86rem;
        margin: 0.8rem 0 0;
        color: #3d4e48;
      }
    `,
  ],
})
export class ApprovalButton {
  @Input() label = 'Auftrag freigeben'
  @Input() locked = false
  @Output() decision = new EventEmitter<boolean>()
  selected = signal(false)
  toggle() {
    if (this.locked) return
    this.selected.update((value) => !value)
    this.decision.emit(this.selected())
  }
}
