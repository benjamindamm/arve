// Test data exclusively. These variations describe the native workspace
// before installation. No part of the CLI mutates Nx or Storybook targets.
import { cpSync, readFileSync, rmSync, writeFileSync } from 'node:fs'
import { join } from 'node:path'

export function angularFixture(dir, variant) {
  cpSync(join(import.meta.dirname, 'fixtures/angular'), dir, { recursive: true })
  if (variant === 'angular') return
  rmSync(join(dir, 'package-lock.json'))
  const read = (file) => readFileSync(join(dir, file), 'utf8')
  const json = (file) => JSON.parse(read(file))
  const write = (file, value) =>
    writeFileSync(join(dir, file), typeof value === 'string' ? value : JSON.stringify(value, null, 2) + '\n')
  const pkg = json('package.json')
  const dev = pkg.devDependencies
  const lib = json('libs/ui/project.json')
  const nx = json('nx.json')
  const plugin = variant === 'angular10' || variant === 'angularCurrentPlugin'
  const latest = variant.startsWith('angularCurrent')
  const webpack =
    variant === 'angularWebpack' || variant === 'angular10' || variant === 'angularCurrentPlugin'
  if (webpack) {
    delete dev['@analogjs/vite-plugin-angular']
    delete dev['@storybook/angular-vite']
    delete dev.vite
    dev['@storybook/angular'] = '11.0.6'
    dev['@angular-devkit/build-angular'] = '22.3.1'
    pkg.dependencies['@angular/animations'] = '22.3.3'
    pkg.dependencies['@angular/platform-browser-dynamic'] = '22.3.3'
    for (const file of [
      'libs/ui/.storybook/main.ts',
      'libs/ui/.storybook/preview.ts',
      'libs/ui/src/lib/approval-button.stories.ts',
    ]) {
      write(file, read(file).replaceAll('@storybook/angular-vite', '@storybook/angular'))
    }
    for (const target of Object.values(lib.targets)) {
      target.executor = target.executor.replace('@storybook/angular-vite', '@storybook/angular')
      target.options.compodoc = false
    }
  }
  if (plugin) {
    dev['@nx/storybook'] = '24.1.1'
    dev['@nx/web'] = '24.1.1'
    nx.plugins = [{ plugin: '@nx/storybook/plugin', options: {} }]
    delete lib.targets
  }
  if (latest) {
    const replacements = {
      '24.1.1': '24.2.1',
      '22.3.3': '22.3.4',
      '22.3.1': '22.3.2',
      '0.2203.1': '0.2203.2',
      '11.0.6': '11.1.1',
      '3.2.0': '3.2.1',
    }
    for (const deps of [pkg.dependencies, dev])
      for (const key in deps) deps[key] = replacements[deps[key]] ?? deps[key]
  } else if (variant === 'angular10') {
    for (const key of ['storybook', '@storybook/angular', '@storybook/addon-docs']) dev[key] = '10.6.10'
  }
  write('package.json', pkg)
  write('libs/ui/project.json', lib)
  write('nx.json', nx)
}
