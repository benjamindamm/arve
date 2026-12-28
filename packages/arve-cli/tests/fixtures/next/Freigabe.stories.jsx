import React, { useState } from 'react'
import Link from 'next/link'
function Freigabe({ label }) {
  const [done, set] = useState(false)
  return (
    <article>
      <button aria-pressed={done} onClick={() => set(!done)}>
        {done ? 'Next erledigt' : label}
      </button>
      <Link href="/kontakt">Kontakt</Link>
    </article>
  )
}
export default {
  title: 'Aktionen/Freigabe',
  args: { label: 'Next starten' },
  argTypes: { label: { control: 'text' } },
  tags: ['autodocs'],
  component: Freigabe,
}
export const Bereit = {}
export const Alternative = { args: { label: 'Andere Option' } }
