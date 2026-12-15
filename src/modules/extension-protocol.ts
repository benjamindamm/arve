export const extensionProtocol = 'arve-extension'
export const extensionProtocolVersion = 1
export const heightBounds = {min: 32, max: 20000} as const

export type FrameMessage =
  | {type: 'ready'}
  | {type: 'height'; height: number}
  | {type: 'focus'; top: number; bottom: number; panelTop?: number; panelBottom?: number}

function validCoordinate(value: unknown): value is number {
  return typeof value === 'number' && Number.isInteger(value) && value >= 0 && value <= heightBounds.max
}

export function frameMessage(value: unknown, expectedInstanceId?: string): FrameMessage | null {
  if (!value || typeof value !== 'object' || Array.isArray(value)) return null
  const message = value as Record<string, unknown>
  if (message.protocol !== extensionProtocol || message.version !== extensionProtocolVersion) return null
  if (message.type === 'ready') return {type: 'ready'}
  if (message.type === 'focus' && expectedInstanceId && message.instanceId === expectedInstanceId) {
    const {top, bottom, panelTop, panelBottom} = message
    if (!validCoordinate(top) || !validCoordinate(bottom) || bottom <= top) return null
    if (panelTop === undefined && panelBottom === undefined) return {type: 'focus', top, bottom}
    if (!validCoordinate(panelTop) || !validCoordinate(panelBottom) || panelTop > top || panelBottom < bottom) return null
    return {type: 'focus', top, bottom, panelTop, panelBottom}
  }
  if (message.type === 'height' && typeof message.height === 'number' && Number.isInteger(message.height) && message.height >= heightBounds.min && message.height <= heightBounds.max) {
    if (expectedInstanceId && message.instanceId !== expectedInstanceId) return null
    return {type: 'height', height: message.height}
  }
  return null
}

/** Host to frame: the only message that assigns the instance id. */
export function initMessage(instanceId: string, props: unknown) {
  return {protocol: extensionProtocol, version: extensionProtocolVersion, type: 'init', instanceId, props}
}
