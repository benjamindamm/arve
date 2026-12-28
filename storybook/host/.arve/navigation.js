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
    // Storybook checks references serially. A slow neighbour must not leave the
    // requested story without Controls or silently discard an early selection.
    const checking = new Map()
    async function resolveStory(ref, id) {
      const refs = api.getRefs()
      if (!Object.hasOwn(refs, ref)) return false
      if (api.getData(id, ref)) return true
      try {
        if (!checking.has(ref))
          checking.set(
            ref,
            api.checkRef(refs[ref]).finally(() => checking.delete(ref)),
          )
        await checking.get(ref)
        return Boolean(api.getData(id, ref))
      } catch {
        return false
      }
    }
    // A retained preview may still show another page when the manager changes
    // references without changing the local ID. Only notify that stale preview.
    const displayed = new Map()
    let activeId, retryFrame
    function syncPreview(remaining = 4) {
      cancelAnimationFrame(retryFrame)
      const path = new URLSearchParams(location.search).get('path')
      const route = path?.match(/^\/(docs|story)\/([^_]+)_(.+)$/)
      if (!route) return
      const [, viewMode, ref, id] = route
      const cached = displayed.get(ref)
      const refresh = activeId === id && cached && cached !== id
      if (!activeId && ref !== Object.keys(api.getRefs())[0]) void resolveStory(ref, id)
      // The URL can change before the manager commits the new reference.
      // setCurrentStory also persists Controls and would restore the old URL.
      if (refresh && api.getUrlState().path !== path) {
        if (remaining) retryFrame = requestAnimationFrame(() => syncPreview(remaining - 1))
        return
      }
      activeId = id
      displayed.set(ref, id)
      if (refresh) api.emit('setCurrentStory', { storyId: id, viewMode, options: { target: ref } })
    }
    syncPreview()
    let selection = 0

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
    const sync = () =>
      requestAnimationFrame(() => {
        syncPreview()
        syncTools()
        send('arve/path')
        reportToolbar()
      })
    window.addEventListener('message', async ({ source, origin, data }) => {
      if (source !== parent || origin !== location.origin) return
      if (data?.type === 'arve/tools' && typeof data.visible === 'boolean') {
        tools = data.visible ? '1' : null
        syncTools()
        reportToolbar()
        return
      }
      if (data?.type !== 'arve/select') return
      const { id, ref, viewMode } = data
      const request = ++selection
      const found = await resolveStory(ref, id)
      if (request !== selection) return
      if (!found) {
        parent.postMessage({ type: 'arve/unavailable', ref, id }, location.origin)
        return
      }
      // selectStory carries URL arguments into a new preview, even across libraries.
      if (api.getCurrentStoryData()?.refId !== ref) api.setQueryParams({ args: null })
      api.selectStory(id, undefined, { ref, viewMode })
      // Returning to a rendered Composition frame can change only the manager URL.
      sync()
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
    window.addEventListener('popstate', () => {
      selection++
      sync()
    })
    api.on('storyChanged', sync)
    api.on('storyRendered', sync)
    api.on('docsRendered', sync)
    send('arve/ready')
    reportToolbar()
  })
}
