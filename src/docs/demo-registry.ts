import {arveRegistry} from '../modules/native'

/** Executable examples come from the module catalog. Labels may change; stored keys do not. */
export function demoOptions(system: string | undefined, current?: string) {
  const options: {value: string; label: string; isDisabled?: boolean}[] = arveRegistry.exampleOptions(system ?? '').map(({value, label}) => ({value, label}))
  if (current && !options.some(option => option.value === current)) options.push({value: current, label: `${current} · bestehende Zuordnung`, isDisabled: true})
  return options
}
