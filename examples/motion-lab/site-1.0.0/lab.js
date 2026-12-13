const root = document.querySelector('#root')
const entry = new URLSearchParams(location.search).get('entry')
const preference = matchMedia('(prefers-reduced-motion: reduce)')
function element(tag, parent, text, cls) {
  const el = document.createElement(tag)
  if (cls) el.className = cls
  if (text) el.textContent = text
  parent.append(el)
  return el
}
function group(name, cls) {
  const row = element('div', root, '', cls)
  row.setAttribute('role', 'group')
  row.setAttribute('aria-label', name)
  return row
}
function roles(items) {
  const row = group('Rolle wählen', 'options')
  const body = element('div', root)
  body.setAttribute('aria-live', 'polite')
  function select(i) {
    const r = items[i]
    Array.from(row.children).forEach((button, n) => button.setAttribute('aria-pressed', String(n === i)))
    body.replaceChildren()
    const panel = element('div', body, '', 'states')
    for (const [title, value] of [
      ['Vorher', r.before],
      ['Nachher', r.after],
    ]) {
      if (title === 'Nachher') element('span', panel, '→').setAttribute('aria-hidden', 'true')
      const box = element('div', panel)
      element('small', box, title)
      element('strong', box, value)
    }
    element('p', body, r.meaning)
    const p = element('p', body)
    element('strong', p, 'Ohne Bewegung · ')
    p.append(r.reduced)
  }
  items.forEach((r, i) => {
    element('button', row, r.label).onclick = () => select(i)
  })
  select(0)
}
function plot(parent, v) {
  const ns = 'http://www.w3.org/2000/svg'
  const svg = document.createElementNS(ns, 'svg')
  svg.setAttribute('viewBox', '-3 -3 106 56')
  svg.setAttribute('aria-hidden', 'true')
  for (const [d, color] of [
    ['M0 0V50H100', '#ccc'],
    ['M0 50 C' + v.map((a, i) => (i % 2 ? 50 - a * 50 : a * 100)).join(' ') + ' 100 0', '#18181b'],
  ]) {
    const path = document.createElementNS(ns, 'path')
    path.setAttribute('fill', 'none')
    path.setAttribute('stroke', color)
    path.setAttribute('stroke-width', '3')
    path.setAttribute('d', d)
    svg.append(path)
  }
  parent.append(svg)
}
function comparison(items, slowFactor) {
  const curves = entry === 'curves'
  const toolbar = group(curves ? 'Verlauf vergleichen' : 'Dauer vergleichen', 'toolbar')
  const start = element('button', toolbar, 'Start', 'primary')
  const pause = element('button', toolbar, 'Pause')
  const reset = element('button', toolbar, 'Zurücksetzen')
  const label = element('label', toolbar)
  const slow = element('input', label)
  slow.type = 'checkbox'
  label.append('Zeitlupe ' + slowFactor + '×')
  const meta = element('div', root, '', 'meta')
  element('small', meta, curves ? 'Gleiche Dauer · ' + items[0].duration + ' ms' : 'Gleicher Weg und Verlauf')
  const status = element('small', meta)
  status.setAttribute('role', 'status')
  const lanes = element('div', root)
  const recipes = curves ? element('details', root) : null
  if (recipes) element('summary', recipes, 'Kurvenwerte anzeigen')
  const targets = items.map((item) => {
    const lane = element('div', lanes, '', 'lane')
    const name = element('div', lane, '', 'name')
    const points = [item.x1, item.y1, item.x2, item.y2]
    const easing = 'cubic-bezier(' + points.join(', ') + ')'
    if (curves) {
      plot(name, points)
      const line = element('p', recipes, item.label + ' · ')
      element('code', line, easing)
    }
    element('span', name, curves ? item.label : item.duration + ' ms')
    const track = element('div', lane, '', 'track')
    track.setAttribute('aria-hidden', 'true')
    const node = element('div', track, '', 'travel')
    element('div', node, '', 'dot')
    return { node, duration: item.duration, easing }
  })
  let animations = [],
    seq = 0,
    phase
  function update(value) {
    phase = value
    pause.disabled = !['playing', 'paused'].includes(value)
    pause.textContent = value === 'paused' ? 'Weiter' : 'Pause'
    slow.disabled = preference.matches
    status.textContent = {
      idle: 'Bereit',
      playing: 'Läuft',
      paused: 'Pausiert',
      done: 'Am Ziel',
      still: 'Direkt am Ziel · Bewegung reduziert',
    }[value]
  }
  function clear(end = false) {
    seq++
    animations.forEach((a) => a.cancel())
    animations = []
    targets.forEach((t) => (t.node.style.transform = end ? 'translateX(100%)' : 'none'))
    update(end ? 'still' : 'idle')
  }
  start.onclick = () => {
    if (preference.matches || !Element.prototype.animate) {
      clear(true)
      return
    }
    clear()
    const ticket = seq
    animations = targets.map((t) =>
      t.node.animate([{ transform: 'translateX(0)' }, { transform: 'translateX(100%)' }], {
        duration: t.duration * (slow.checked ? slowFactor : 1),
        easing: t.easing,
        fill: 'forwards',
      }),
    )
    update('playing')
    Promise.all(animations.map((a) => a.finished)).then(
      () => {
        if (ticket === seq) update('done')
      },
      () => {},
    )
  }
  pause.onclick = () => {
    const stop = phase === 'playing'
    for (const a of animations)
      if (stop && a.playState === 'running') a.pause()
      else if (!stop && a.playState === 'paused') a.play()
    update(stop ? 'paused' : 'playing')
  }
  reset.onclick = () => clear()
  slow.onchange = () => clear()
  preference.onchange = () => {
    if (preference.matches && phase !== 'idle') clear(true)
    else update(phase === 'still' && !preference.matches ? 'done' : phase)
  }
  clear()
}
const base = { protocol: 'arve-extension', version: 1 }
const ready = () => parent.postMessage({ ...base, type: 'ready' }, '*')
let timer, previous
addEventListener('message', ({ source, origin, data }) => {
  if (
    source !== parent ||
    data?.protocol !== base.protocol ||
    data.version !== 1 ||
    data.type !== 'init' ||
    typeof data.instanceId !== 'string'
  )
    return
  clearInterval(timer)
  const key = JSON.stringify([data.instanceId, data.props])
  if (key === previous) return
  previous = key
  root.replaceChildren()
  const p = data.props || {}
  const items = Object.keys(p)
    .filter((k) => /^item\d+$/.test(k))
    .sort()
    .map((k) => p[k])
  if (!items.length) element('p', root, 'Keine Vergleichswerte hinterlegt.')
  else if (entry === 'roles') roles(items)
  else comparison(items, p.slowFactor || 4)
  observer?.disconnect()
  observer = new ResizeObserver(() =>
    parent.postMessage(
      {
        ...base,
        instanceId: data.instanceId,
        type: 'height',
        height: Math.ceil(root.getBoundingClientRect().height),
      },
      origin === 'null' ? '*' : origin,
    ),
  )
  observer.observe(root)
})
let observer
if (parent !== window) {
  timer = setInterval(ready, 500)
  ready()
} else element('p', root, 'Diese Darstellung erhält die Vergleichswerte aus der Handbuchseite.')
