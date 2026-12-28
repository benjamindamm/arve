import type { Meta, StoryObj } from '@storybook/angular-vite'
import { ApprovalButton } from './approval-button.component'

const meta: Meta<ApprovalButton> = {
  title: 'Aktionen/Freigabe',
  component: ApprovalButton,
  tags: ['autodocs'],
  args: { label: 'Auftrag freigeben', locked: false },
  argTypes: {
    label: { control: 'text', description: 'Beschriftung der Aktion' },
    locked: { control: 'boolean', description: 'Sperrt die Freigabe' },
    decision: { action: 'Entscheidung', description: 'Signal an die Anwendung' },
  },
  parameters: {
    docs: { description: { component: 'Freigabe eines geprüften Auftrags im Angular-Arbeitsbereich.' } },
  },
}
export default meta
type Story = StoryObj<ApprovalButton>
export const Bereit: Story = {}
export const Gesperrt: Story = { args: { locked: true } }
