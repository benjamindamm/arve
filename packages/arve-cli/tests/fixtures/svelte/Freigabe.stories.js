import Freigabe from './Freigabe.svelte'
export default {
  title: 'Aktionen/Freigabe',
  component: Freigabe,
  tags: ['autodocs'],
  args: { label: 'Svelte starten' },
  argTypes: { label: { type: 'string', control: 'text' } },
}
export const Bereit = {}
export const Alternative = { args: { label: 'Andere Option' } }
