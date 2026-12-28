export default {
  title: 'Aktionen/Freigabe',
  args: { label: 'HTML starten' },
  argTypes: { label: { control: 'text' } },
  render: ({ label }) => {
    const b = document.createElement('button')
    b.textContent = label
    b.onclick = () => {
      b.textContent = 'HTML erledigt'
      b.setAttribute('aria-pressed', 'true')
    }
    return b
  },
}
export const Bereit = {}
export const Alternative = { args: { label: 'Andere Option' } }
