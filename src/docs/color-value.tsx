import { Fragment } from 'react'

// A swatch is supplementary. The literal value stays readable and selectable.
const hex = /^#(?:[0-9a-f]{3,4}|[0-9a-f]{6}|[0-9a-f]{8})$/i
const samples = /(?<![\w#])(#(?:[0-9a-f]{8}|[0-9a-f]{6}|[0-9a-f]{3,4}))(?![\w])/gi

export function ColorValue({value}: {value: string}) {
  if (!hex.test(value)) return <>{value}</>
  return <span className="hex-value"><span aria-hidden="true" style={{backgroundColor:value}}/>{value}</span>
}

export function ColorText({text}: {text: string}) {
  return <>{text.split(samples).map((part, i) => i % 2
    ? <ColorValue key={i} value={part}/>
    : <Fragment key={i}>{part}</Fragment>)}</>
}
