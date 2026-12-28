export const picture = (view, side, path) =>
  '/api/image?' + new URLSearchParams({ draft: view.draft.id, side, stamp: view.versions[side]?.stamp, path })
export async function api(action, payload = {}) {
  const response = await fetch('/api/' + action, {
    method: 'POST',
    credentials: 'same-origin',
    headers: { 'content-type': 'application/json', 'x-arve-studio': '1' },
    body: JSON.stringify(payload),
    cache: 'no-store',
  })
  const value = await response.json()
  if (!response.ok)
    throw Object.assign(Error(value.message), {
      status: response.status,
      demo: value.demo,
      request: value.request,
    })
  return value
}
