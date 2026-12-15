import { useState } from 'react'

function Button({ label }) {
  const [pressed, setPressed] = useState(false)
  return (
    <button
      style={{ background: 'rgb(246, 230, 82)' }}
      aria-pressed={pressed}
      onClick={() => setPressed((value) => !value)}
    >
      {label}
    </button>
  )
}
export default { title: 'Komponenten/Button' }
export const Aufgabe = {
  args: { label: 'Prüfbibliothek' },
  argTypes: { label: { control: 'select', options: ['Prüfbibliothek', 'Senden', 'Speichern'] } },
  render: (args) => <Button {...args} />,
}
