/**
 * Editorial diagrams, never interactive copies of a component. The source
 * selects a silhouette, independent of its library, title or component name.
 * Coordinates share a 104 × 64 frame. Only the paths in this file are drawn.
 */
type Drawing = { line: string; solid?: string; shade?: string; reverse?: string }
const box = (x: number, y: number, w: number, h: number, r = 3) =>
  `M${x + r} ${y}h${w - r * 2}q${r} 0 ${r} ${r}v${h - r * 2}q0 ${r} -${r} ${r}h-${w - r * 2}q-${r} 0 -${r} -${r}v-${h - r * 2}q0 -${r} ${r} -${r}Z`
const circle = (x: number, y: number, r: number) =>
  `M${x - r} ${y}a${r} ${r} 0 1 0 ${r * 2} 0a${r} ${r} 0 1 0 -${r * 2} 0Z`
const axes = 'M11 9v45h83'
const bars = 'M21 54V32h13v22m11 0V14h13v40m11 0V24h13v30'
const trend = 'M15 44 35 26 52 35 71 14 89 22'
const overlay = box(9, 8, 86, 48, 5)
const modal = box(22, 16, 60, 34, 4)
const options = box(11, 30, 82, 26)
const select = box(11, 8, 82, 18)
const calendar = box(20, 10, 64, 46, 5) + 'M20 24h64M35 7v8m34-8v8M32 34h6m11 0h6m11 0h6M32 45h6m11 0h6'
const entries = 'M19 37h43M19 47h28'
const table = box(9, 9, 86, 46) + 'M9 22h86M9 33h86M9 44h86M35 9v46m31-46v46M15 16h12m14 0h16m15 0h14'
const toggle = box(12, 19, 80, 26, 5) + 'M39 19v26M65 19v26'
const person = circle(52, 25, 8) + 'M35 49c1-16 33-16 34 0'
const shapes: Record<string, Drawing> = {
  // Choices and values.
  check: {
    line: box(15, 13, 14, 14, 2) + box(15, 37, 14, 14, 2) + 'M37 20h49M37 44h39',
    solid: box(15, 13, 14, 14, 2),
    reverse: 'M18 20l3 3 5-6',
  },
  switch: {
    line: box(16, 21, 42, 23, 11) + 'M66 32h21',
    solid: box(16, 21, 42, 23, 11) + circle(46, 32.5, 7),
  },
  'radio-options': {
    line: circle(22, 20, 8) + circle(22, 44, 8) + 'M39 20h45M39 44h35',
    solid: circle(22, 20, 4),
  },
  range: {
    line: 'M13 32h40m15 0h23' + circle(60, 32, 8),
    solid: box(13, 30, 40, 4, 2),
    shade: circle(60, 32, 8),
  },
  select: {
    line: select + 'M19 17h33m24-2 4 4 4-4' + options + entries,
    shade: box(14, 32, 76, 10, 2),
  },
  'compact-select': {
    line: box(11, 20, 82, 24, 4) + 'M20 32h32M70 20v24m7-14 4 4 4-4',
    shade: box(70, 20, 23, 24, 4),
  },
  'search-select': {
    line: select + circle(22, 16, 4) + 'M25 19l4 4M34 17h19M56 13v8' + options + entries + 'M73 36l3 3 6-6',
    shade: box(14, 32, 76, 10, 2),
  },
  'pressed-buttons': {
    line: toggle + 'M19 27h13m-13 5h9m-9 5h13M72 27h13m-9 5h9m-13 5h13',
    solid: box(39, 19, 26, 26, 0),
    reverse: 'M45 27h14m-11 5h8m-11 5h14',
  },
  calendar: { line: calendar, solid: box(63, 40, 12, 10, 2) },
  'date-field': {
    line:
      box(9, 18, 86, 28, 4) + 'M17 32h9m5 0h9m5 0h13' + box(69, 24, 17, 16, 2) + 'M69 30h17M73 22v4m9-4v4',
    shade: box(69, 24, 17, 6, 2),
  },

  // Inputs and actions.
  button: { line: box(13, 19, 78, 26, 6), solid: box(13, 19, 78, 26, 6), reverse: 'M35 32h34' },
  'joined-buttons': {
    line: box(10, 19, 84, 26, 5) + 'M67 19v26m10-15 4 4 4-4M22 32h32',
    shade: box(68, 19, 26, 26, 5),
  },
  keys: {
    line:
      box(15, 19, 28, 26, 5) +
      box(60, 19, 28, 26, 5) +
      'M15 39q0 3 5 3h18q5 0 5-3m17 0q0 3 5 3h18q5 0 5-3M25 31h8m-4-4v8M47 32h9m-4-4v8m19-1v-8m0 4h6m-6 0 5-4m-5 4 5 4',
  },
  field: { line: box(10, 19, 84, 26, 4) + 'M19 32h32M55 25v14' },
  'labelled-field': {
    line: 'M12 11h30' + box(11, 20, 82, 23, 4) + 'M20 32h30m-38 20h50',
    solid: box(12, 9, 30, 4, 2),
  },
  'adorned-input': {
    line: box(9, 18, 86, 28, 4) + 'M17 32h28m19-14v28m9-14h12m-5-5 5 5-5 5',
    shade: box(64, 18, 31, 28, 4),
  },
  digits: {
    line: [10, 32, 54, 76].map((x) => box(x, 18, 18, 28)).join('') + 'M63 26v12',
    solid: circle(19, 32, 2.6) + circle(41, 32, 2.6),
  },
  label: { line: 'M12 13h39m6-3v6m-3-3h6', solid: box(12, 11, 39, 4, 2), shade: box(11, 23, 82, 25, 4) },
  questions: {
    line:
      'M14 10h76M14 24h45' +
      circle(18, 36, 4) +
      circle(18, 49, 4) +
      'M28 36h30M28 49h22M77 46h9l-4-4m4 4-4 4',
    solid: box(14, 8, 33, 4, 2) + circle(18, 36, 2),
    shade: box(70, 38, 23, 16, 4),
  },
  'multiline-field': { line: box(11, 10, 82, 44, 4) + 'M20 21h62m-62 9h50m-50 9h24M86 42l-6 6m7-2-3 3' },

  // Navigation.
  'expand-rows': {
    line: 'M11 8h82M18 17h28m30-2 4 4 4-4M11 26h82M18 35h39m19 2 4-4 4 4M18 44h49m-49 6h34M11 57h82',
    shade: box(11, 39, 82, 15, 2),
  },
  trail: { line: 'M9 32h18m6-5 5 5-5 5m12-5h12m6-5 5 5-5 5m12-5h18', solid: box(75, 30, 18, 4, 2) },
  disclosure: { line: 'M15 17l5 5 5-5m8 3h50M20 29v20m9-14h47m-47 10h33', shade: box(10, 10, 84, 18, 4) },
  'search-menu': {
    line:
      box(14, 6, 76, 52, 5) +
      circle(25, 15, 4) +
      'M28 18l3 3M36 16h25M14 25h76M33 35h31M33 47h23M22 35h4m-4 12h4M78 33v4h-6',
    shade: box(17, 29, 70, 12, 2),
  },
  'pointer-menu': {
    line: 'M14 14l8 24 4-9 10-3ZM28 34l6 9' + box(39, 13, 51, 41, 4) + 'M47 24h26M47 33h32M39 41h51M47 47h21',
    shade: box(41, 18, 47, 10, 2),
  },
  menu: {
    line:
      box(19, 7, 38, 15, 4) + 'M27 15h9m8-2 3 3 3-3' + box(19, 26, 66, 31, 4) + 'M27 34h23m-23 8h43m-43 8h28',
    shade: box(21, 29, 62, 9, 2),
  },
  'menu-bar': {
    line:
      'M8 12h20m8 0h15m8 0h18m7 0h10M8 21h20m57 0h9' + box(30, 20, 53, 36) + 'M37 29h24M37 38h16M37 47h35',
    shade: box(31, 6, 25, 12, 2),
  },
  'navigation-bar': {
    line: box(8, 8, 88, 47, 4) + 'M8 25h88M37 17h17m7 0h10m7 0h10M18 35h32m-32 8h22',
    solid: box(15, 13, 9, 8, 2),
    shade: box(62, 30, 26, 18, 2),
  },
  pages: {
    line:
      'M16 27l-5 5 5 5m72-10 5 5-5 5' +
      box(23, 21, 16, 22) +
      box(44, 21, 16, 22) +
      box(65, 21, 16, 22) +
      'M28 32h6m36 0h6',
    solid: box(44, 21, 16, 22),
    reverse: 'M49 32h6',
  },
  'scroll-track': {
    line: box(16, 7, 72, 50, 5) + 'M78 8v48M25 17h40M25 27h29M25 37h35M25 47h26',
    solid: box(81, 15, 4, 21, 2),
  },
  'side-nav': {
    line: overlay + 'M39 8v48M16 17h13m-13 9h16m-16 9h10M47 18h30m-30 9h38m-38 9h28',
    shade: box(9, 8, 30, 48, 4),
  },
  tabs: { line: 'M10 24h84m-77-9h15m12 0h16m13 0h14M17 36h62M17 46h43', solid: box(12, 22, 26, 4, 2) },

  // Overlays and feedback.
  dialog: { line: modal + 'M30 24h31m-31 8h42', solid: box(58, 38, 16, 6, 2), shade: overlay + modal },
  confirmation: {
    line: modal + 'M44 26h25M44 32h16M32 40h14' + circle(33, 28, 6) + 'M33 25v3m0 3h.1',
    solid: box(54, 37, 20, 7, 2),
    shade: overlay + modal,
  },
  'bottom-panel': {
    line: overlay + 'M9 32q0-6 6-6h74q6 0 6 6M44 31h16M19 40h41m-41 8h26',
    shade: box(9, 8, 86, 18, 4),
    solid: box(71, 42, 16, 7, 2),
  },
  'side-panel': {
    line: overlay + 'M53 8v48M60 17h20m5-2 4 4m-4 0 4-4M60 26h25m-25 7h18',
    shade: box(9, 8, 44, 48, 4),
    solid: box(70, 43, 17, 7, 2),
  },
  'link-preview': {
    line: box(16, 7, 72, 36, 4) + circle(31, 24, 8) + 'M46 18h26m-26 7h33m-33 7h19M28 51h42M28 56h42',
    shade: circle(31, 24, 8),
  },
  'floating-panel': {
    line: box(17, 7, 70, 32, 4) + 'M46 39l6 6 6-6M25 16h26m-26 7h40m-40 7h19',
    solid: box(39, 48, 26, 9, 2),
  },
  hint: {
    line: circle(52, 46, 8) + 'M52 44v6m0-9h.1',
    solid: 'M29 9h46q4 0 4 4v12q0 4-4 4H58l-6 6-6-6H29q-4 0-4-4V13q0-4 4-4Z',
    reverse: 'M36 19h32',
  },
  feedback: {
    line: box(9, 14, 86, 36, 5) + circle(22, 31, 7) + 'M22 33v-6m0 9h.1M36 25h30m-30 8h46m-46 8h36',
    shade: circle(22, 31, 7),
  },
  'empty-state': {
    line: 'M36 21l6-11h20l6 11v9H36zM36 21h11l3 4h4l3-4h11M27 38h50M36 45h32',
    solid: box(43, 50, 18, 6, 2),
  },
  'progress-track': { line: box(11, 28, 82, 9, 4), solid: box(11, 28, 52, 9, 4) },
  placeholder: {
    line: '',
    shade: circle(25, 23, 12) + box(45, 13, 44, 7) + box(45, 26, 32, 7) + box(13, 42, 76, 10),
  },
  'loading-ring': { line: circle(52, 32, 20), solid: 'M52 9a23 23 0 0 1 23 23h-6a17 17 0 0 0-17-17Z' },
  notice: {
    line: box(28, 29, 65, 24, 4) + 'M35 40l3 3 6-7M50 38h24M50 45h17M81 36l5 5m0-5-5 5',
    shade: 'M9 8h86v17H24v31H9Z',
  },
  // Content.
  frame: {
    line: box(12, 10, 80, 44, 2) + 'M22 44l18-18 14 14 8-8 13 13M18 15h9m-9 0v8m68 25h-9m9 0v-8',
    solid: circle(66, 21, 4),
  },
  portrait: { line: circle(52, 32, 24) + person, shade: circle(52, 32, 24) },
  badge: {
    line: box(25, 22, 54, 20, 10) + 'M43 32h26',
    solid: circle(35, 32, 3),
    shade: box(25, 22, 54, 20, 10),
  },
  content: { line: box(19, 7, 66, 50, 5) + 'M27 38h30m-30 8h45', shade: box(26, 14, 52, 16, 2) },
  gallery: {
    line:
      box(22, 10, 60, 39, 4) +
      'M7 10h5q4 0 4 4v31q0 4-4 4H7m90-39h-5q-4 0-4 4v31q0 4 4 4h5M32 38l13-12 10 10 6-6 9 9M40 56h3m18 0h3',
    solid: circle(52, 56, 2.5) + circle(61, 22, 3),
  },
  code: {
    line: box(10, 8, 84, 48, 4) + 'M10 21h84M19 15h1m6 0h1m6 0h1M40 31l-8 7 8 7m24-14 8 7-8 7m-9-16-6 18',
    shade: box(10, 8, 84, 13, 3),
  },
  'list-item': {
    line: box(8, 15, 88, 34, 4) + 'M37 27h32m-32 9h21M82 27l5 5-5 5',
    shade: box(14, 22, 16, 20, 3),
  },
  divider: { line: 'M12 14h33m-33 7h55M12 43h42m-42 7h55', solid: box(10, 31, 84, 2, 1) },
  // Conversations.
  file: {
    line:
      box(9, 14, 86, 36, 5) + 'M27 41H17V23h8l5 5v13h-3m-2-18v6h5M38 28h31M38 36h21M80 26v11m-4-4 4 4 4-4',
    shade: box(17, 23, 13, 18, 2),
  },
  bubbles: {
    line: 'M13 10h58v20H27l-8 6v-6h-6ZM23 20h34M33 37h58v17h-8v6l-7-6H33ZM43 45h34',
    shade: box(33, 37, 58, 17, 3),
  },
  'reading-mark': {
    line: 'M10 32h24m36 0h24M10 13h36M10 20h26m29 24h29m-38 7h38',
    solid: box(38, 27, 28, 10, 5),
  },
  'conversation-scroll': {
    line: 'M11 9h49v14H11ZM46 28h44v14H46ZM11 48h24v8H11ZM52 42v10m-4-4 4 4 4-4' + circle(52, 47, 10),
    shade: box(46, 28, 44, 14, 2),
  },
  message: {
    line: circle(17, 17, 7) + 'M31 15h31' + box(30, 24, 63, 24, 4) + 'M38 32h44M38 40h25m16 15 3 3 7-7',
    shade: circle(17, 17, 7),
  },
  'step-log': {
    line:
      circle(20, 14, 6) +
      circle(20, 32, 6) +
      circle(20, 50, 6) +
      'M20 20v6m0 12v6m15-30h38m-38 18h49m-49 18h26M17 14l2 2 4-5M17 29l6 6m0-6-6 6',
    shade: box(31, 26, 58, 12),
  },
  // Structured data.
  table: { line: table, shade: box(9, 9, 86, 13) },
  'selectable-table': {
    line:
      box(9, 17, 86, 38) +
      'M9 29h86M9 42h86M28 17v38M62 17v38M16 34l2 2 4-5M34 23h19m15 0h14M34 36h11m23 0h20M34 49h19m15 0h15' +
      box(10, 6, 34, 6, 2) +
      box(16, 46, 6, 6, 1),
    shade: box(9, 29, 86, 13, 0),
  },
  chart: {
    line: 'M9 10h43m24 0h16M9 18h86M13 51h78M19 51V33h13v18m11 0V25h13v26m11 0V39h13v12',
    shade: box(19, 33, 13, 18, 1) + box(43, 25, 13, 26, 1) + box(67, 39, 13, 12, 1),
  },
  columns: {
    line: axes + bars,
    solid: box(45, 14, 13, 40, 1),
    shade: box(21, 32, 13, 22, 1) + box(69, 24, 13, 30, 1),
  },
  'area-plot': { line: axes + trend, shade: trend + 'V54H15Z' },
  'line-plot': { line: axes + trend, solid: circle(35, 26, 3) + circle(52, 35, 3) + circle(71, 14, 3) },
  sectors: {
    line: circle(52, 32, 23) + 'M52 9v23l-16 16M52 32h23',
    solid: 'M52 9a23 23 0 0 1 23 23H52Z',
    shade: 'M52 32H75a23 23 0 0 1-39 16Z',
  },
  radar: {
    line: 'M52 6l25 19-10 29H37L27 25ZM52 6v27m-25-8 25 8 25-8M37 54l15-21 15 21M52 16l20 10-13 17-18 5-4-20Z',
    shade: 'M52 16l20 10-13 17-18 5-4-20Z',
  },
  rings: {
    line: 'M52 8a24 24 0 1 1-24 24M52 16a16 16 0 1 1-10 28M52 24a8 8 0 0 1 8 8',
    solid: circle(28, 32, 2) + circle(42, 44, 2) + circle(60, 32, 2),
  },
  'point-label': {
    line: axes + 'M16 46l17-12 15 6 22-14 19 12M48 40v14',
    solid: circle(48, 40, 4) + box(23, 8, 40, 14, 3),
    reverse: 'M31 15h23',
  },
}

export function CatalogueMiniature({ shape }: { shape?: string }) {
  const known = shape && Object.hasOwn(shapes, shape) ? shape : 'content'
  const { line, solid, shade, reverse } = shapes[known]
  return (
    <svg
      viewBox="0 0 104 64"
      data-shape={known}
      aria-hidden="true"
      focusable="false"
      fill="none"
      className="catalogue-miniature"
    >
      {shade && <path d={shade} fill="currentColor" fillRule="evenodd" opacity=".13" />}
      {solid && <path d={solid} fill="currentColor" fillRule="evenodd" />}
      <g strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round">
        {line && <path stroke="currentColor" d={line} />}
        {reverse && <path stroke="var(--background,#fff)" d={reverse} />}
      </g>
    </svg>
  )
}
