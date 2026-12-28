import type { Preview } from '@storybook/angular-vite'
const preview: Preview = {
  parameters: { layout: 'centered', controls: { expanded: true } },
  globalTypes: {
    theme: {
      description: 'Farbwelt',
      toolbar: {
        title: 'Farbwelt',
        items: [
          { value: 'day', title: 'Tageslicht' },
          { value: 'night', title: 'Nachtansicht' },
        ],
      },
    },
  },
  initialGlobals: { theme: 'day' },
  decorators: [
    (render, context) => {
      document.documentElement.dataset.theme = context.globals.theme
      document.body.style.background = context.globals.theme === 'night' ? '#192b36' : '#ffffff'
      return render()
    },
  ],
}
export default preview
