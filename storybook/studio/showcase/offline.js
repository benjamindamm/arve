// The public comparison has neither credentials nor a network transport.
// Page positions live only in the mounted workspace.
export async function api(action) {
  if (action === 'position') return { saved: false }
  throw Error('Nur in einem verbundenen Studio verfügbar.')
}
export function picture() {
  throw Error('Diese Übung enthält keine Bilddateien.')
}
