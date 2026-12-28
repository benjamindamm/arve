import React from 'react'
export default {
  id: 'firma_teile',
  title: 'Eigene Gruppe/Formular',
  args: { label: 'Ursprung' },
  argTypes: { label: { type: 'string', control: 'text' } },
  tags: ['autodocs'],
  render: ({ label }) => <button>{label}</button>,
}
export const Inhalt = {}
