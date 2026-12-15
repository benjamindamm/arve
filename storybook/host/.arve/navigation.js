import { addons } from 'storybook/manager-api'

// The standalone manager keeps its own sidebar and keyboard shortcuts.
if (window !== parent && window.name === 'arve-manager') {
  addons.setConfig({
    layoutCustomisations: {
      showSidebar: () => false,
      showToolbar: (state, visible) =>
        state.viewMode === 'docs' ? state.customQueryParams?.arveTools === '1' : visible,
    },
  })
  addons.register('arve/navigation', (api) => {
    // Back and forward can restore a previous URL. Visibility belongs to the tab.
    let tools = new URLSearchParams(location.search).get('arveTools')
    const syncTools = () => {
      if (new URLSearchParams(location.search).get('arveTools') !== tools)
        api.applyQueryParams({ arveTools: tools }, { replace: true })
    }
    const send = (type) =>
      parent.postMessage({ type, path: new URLSearchParams(location.search).get('path') }, location.origin)
    // Report the manager's applied Docs layout. A story has its own toolbar.
    const reportToolbar = () =>
      requestAnimationFrame(() => {
        if (api.getUrlState().viewMode === 'docs') {
          const visible = api.getShowToolbarWithCustomisations(false)
          parent.postMessage({ type: 'arve/toolbar', visible }, location.origin)
        }
      })
    window.addEventListener('message', ({ source, origin, data }) => {
      if (source !== parent || origin !== location.origin) return
      if (data?.type === 'arve/tools' && typeof data.visible === 'boolean') {
        tools = data.visible ? '1' : null
        syncTools()
        reportToolbar()
        return
      }
      if (data?.type !== 'arve/select') return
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
    const sync = () =>
      requestAnimationFrame(() => {
        syncTools()
        send('arve/path')
        reportToolbar()
      })
    window.addEventListener('popstate', sync)
    api.on('storyChanged', sync)
    api.on('storyRendered', sync)
    api.on('docsRendered', sync)
    send('arve/ready')
    reportToolbar()
  })
}
