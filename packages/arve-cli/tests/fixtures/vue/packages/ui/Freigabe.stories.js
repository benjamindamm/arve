import Approval from './Approval.vue'
export default {
  title: 'Aktionen/Freigabe',
  args: { label: 'Vue starten' },
  argTypes: { label: { control: 'text' } },
  tags: ['autodocs'],
  component: Approval,
}
export const Bereit = {}
export const Alternative = { args: { label: 'Andere Option' } }
