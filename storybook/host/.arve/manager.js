import { addons } from 'storybook/manager-api'

// The standalone manager keeps its own sidebar and keyboard shortcuts.
if (window !== parent && window.name === 'arve-manager') {
  addons.setConfig({ layoutCustomisations: { showSidebar: () => false } })
  addons.register('arve/navigation', (api) => {
    const send = (type) =>
      parent.postMessage({ type, path: new URLSearchParams(location.search).get('path') }, location.origin)
    window.addEventListener('message', ({ source, origin, data }) => {
      if (source !== parent || origin !== location.origin || data?.type !== 'arve/select') return
      const { id, ref, viewMode } = data
      if (Object.hasOwn(api.getRefs(), ref)) api.selectStory(id, undefined, { ref, viewMode })
    })
    window.addEventListener(
      'keydown',
      (event) => {
        if ((event.ctrlKey || event.metaKey) && event.key.toLowerCase() === 'k') {
          event.preventDefault()
          event.stopImmediatePropagation()
          send('arve/search')
        }
      },
      true,
    )
    const sync = () => requestAnimationFrame(() => send('arve/path'))
    window.addEventListener('popstate', sync)
    api.on('storyChanged', sync)
    api.on('storyRendered', sync)
    api.on('docsRendered', sync)
    send('arve/ready')
  })
}
