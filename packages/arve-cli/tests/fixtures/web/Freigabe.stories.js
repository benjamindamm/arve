import { html, LitElement } from 'lit'
class MatrixButton extends LitElement {
  static properties = { label: { type: String }, done: { state: true } }
  constructor() {
    super()
    this.done = false
  }
  render() {
    return html`<button aria-pressed=${this.done} @click=${() => (this.done = !this.done)}>
      ${this.done ? 'Web erledigt' : this.label}
    </button>`
  }
}
customElements.define('matrix-button', MatrixButton)
export default {
  title: 'Aktionen/Freigabe',
  args: { label: 'Web starten' },
  argTypes: { label: { control: 'text' } },
  render: ({ label }) => html`<matrix-button .label=${label}></matrix-button>`,
}
export const Bereit = {}
export const Alternative = { args: { label: 'Andere Option' } }
