import React, { useState } from 'react'
function Freigabe({ label }) {
  const [done, set] = useState(false)
  return (
    <article>
      <button aria-pressed={done} onClick={() => set(!done)}>
        {done ? 'V9 erledigt' : label}
      </button>
    </article>
  )
}
export default {
  title: 'Aktionen/Freigabe',
  args: { label: 'V9 starten' },
  argTypes: { label: { control: 'text' } },
  tags: ['autodocs'],
  component: Freigabe,
}
export const Bereit = {}
export const Alternative = { args: { label: 'Andere Option' } }
