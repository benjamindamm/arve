/** Loading a lazy frame is not a handshake failure until it is actually needed. */
export function frameDeadline(onTimeout: () => void, milliseconds = 10000) {
  let timer: ReturnType<typeof setTimeout> | undefined
  let complete = false
  return {
    start() {
      if (complete || timer !== undefined) return
      timer = setTimeout(() => { if (!complete) onTimeout() },milliseconds)
    },
    finish() { complete = true; clearTimeout(timer) },
    dispose() { complete = true; clearTimeout(timer) },
  }
}
