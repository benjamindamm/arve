import type {FrameMessage} from '../modules/extension-protocol'

type Focus = Extract<FrameMessage, {type: 'focus'}>

/** Only move as far as necessary to show the control and its focus ring. */
export function focusDelta(top: number, bottom: number, height: number) {
  if (height <= 0 || bottom <= top) return 0
  const margin = Math.min(10, Math.max(0, (height - (bottom - top)) / 2))
  if (bottom - top > height) {
    if (top <= 0 && bottom >= height) return 0
    return top
  }
  if (top < margin) return top - margin
  if (bottom > height - margin) return bottom - height + margin
  return 0
}

// Keep a short popup together. In a shorter window the actual target takes priority.
export function focusInterval(message: Focus, height: number, frameHeight: number) {
  const {top, bottom, panelTop, panelBottom} = message
  if (panelTop !== undefined && panelBottom !== undefined && panelBottom <= frameHeight && panelBottom - panelTop <= height - 20) {
    return {top: panelTop, bottom: panelBottom}
  }
  return {top, bottom}
}

export function revealExampleFocus(frame: HTMLIFrameElement | null, message: Focus) {
  if (!frame || document.activeElement !== frame || !document.hasFocus()) return
  if (message.bottom > frame.clientHeight || !frame.getClientRects().length) return
  const move = (start: number, height: number) => {
    const y = frame.getBoundingClientRect().top + frame.clientTop - start
    const interval = focusInterval(message, height, frame.clientHeight)
    return focusDelta(y + interval.top, y + interval.bottom, height)
  }

  // The editor may have a scrollable panel around the same example host.
  for (let node = frame.parentElement; node && node !== document.body; node = node.parentElement) {
    if (node.scrollHeight <= node.clientHeight || !['auto','scroll'].includes(getComputedStyle(node).overflowY)) continue
    const top = move(node.getBoundingClientRect().top + node.clientTop, node.clientHeight)
    if (top) node.scrollBy({top, behavior: 'instant'})
  }
  const visual = window.visualViewport
  const top = move(visual?.offsetTop ?? 0, visual?.height ?? window.innerHeight)
  if (top) window.scrollBy({top, behavior: 'instant'})
}
