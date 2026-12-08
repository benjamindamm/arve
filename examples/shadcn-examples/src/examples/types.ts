export type DemoProps = {label: string}

export function text(label: string, fallback: string) {
  return label.trim() || fallback
}
