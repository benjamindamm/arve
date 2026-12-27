import assert from 'node:assert/strict'
import { mkdirSync, readFileSync, writeFileSync } from 'node:fs'
import { basename, join } from 'node:path'
import ts from 'typescript'

const groups = ['inputs', 'layers', 'navigation', 'tables', 'charts', 'information']

// Resolve the handbook's exported scenario tables, including shared variants, spreads
// and re-exports. Only follow the local sources staged by prepareNative.
export function prepareDemos(dir, output) {
  const options = {
    allowJs: true,
    types: [],
    noLib: true,
    jsx: ts.JsxEmit.Preserve,
    module: ts.ModuleKind.ESNext,
    moduleResolution: ts.ModuleResolutionKind.Bundler,
  }
  const host = ts.createCompilerHost(options)
  const { fileExists } = host
  const local = ts.sys.resolvePath(dir) + '/'
  host.fileExists = (file) => file.startsWith(local) && fileExists(file)
  const files = groups.map((group) => join(dir, 'handbook', group + '.jsx'))
  const program = ts.createProgram(files, options, host)
  const checker = program.getTypeChecker()
  const { scales } = JSON.parse(readFileSync(join(output, 'src/docs/foundation-colors.json'), 'utf8'))
  const demos = new Map()
  mkdirSync(join(output, 'demos'), { recursive: true })
  for (const [i, file] of files.entries()) {
    const module = checker.getSymbolAtLocation(program.getSourceFile(file))
    const group = checker.getExportsOfModule(module).find((item) => item.name === groups[i])
    for (const entry of checker.getTypeOfSymbol(group).getProperties()) {
      for (const part of checker.getTypeOfSymbol(entry).getProperties()) {
        const id = entry.name + '-' + part.name
        assert(/^[a-z0-9-]+$/.test(id) && !demos.has(id), 'Ungültiges oder doppeltes Beispiel ' + id)
        const code = exampleModule(checker, part.valueDeclaration.initializer, entry.name, scales)
        demos.set(id, code)
        writeFileSync(join(output, 'demos', id + '.jsx'), code)
      }
    }
  }
  return demos
}

// Keep the original JSX, comments and handlers. Follow lexical bindings instead of
// matching names in strings or pulling the entire group into the clipboard.
function exampleModule(checker, example, entry, scales) {
  const imports = new Map()
  const visited = new Set()
  const declarations = new Map()
  function addImport(path, name) {
    if (!imports.has(path)) imports.set(path, new Set())
    imports.get(path).add(name)
  }
  function binding(node) {
    return ts.isShorthandPropertyAssignment(node.parent)
      ? checker.getShorthandAssignmentValueSymbol(node.parent)
      : checker.getSymbolAtLocation(node)
  }
  function resolve(node) {
    const symbol = binding(node)
    return symbol?.flags & ts.SymbolFlags.Alias ? checker.getAliasedSymbol(symbol) : symbol
  }
  function include(statement) {
    if (visited.has(statement)) return
    visited.add(statement)
    const code = source(statement).replace(/^export /, '')
    declarations.set(statement, code)
  }
  function source(root) {
    const file = root.getSourceFile()
    let code = ''
    let offset = root.getStart()
    function replace(node, text) {
      code += file.text.slice(offset, node.getStart()) + text
      offset = node.end
    }
    function visit(node) {
      // The handbook palette is data. Ship the referenced values, not a repository import.
      if (ts.isCallExpression(node) && node.expression.text === 'tone') {
        const [family, step] = node.arguments
        const color = scales.find((s) => s.id === family.text)?.values[step.text]
        assert(color, node.getText())
        return replace(node, JSON.stringify(color))
      }
      if (ts.isIdentifier(node)) {
        if (ts.isPropertyAccessExpression(node.parent) && node.parent.name === node) return
        const local = binding(node)?.declarations?.[0]
        const target = resolve(node)?.valueDeclaration
        if (local && (ts.isNamespaceImport(local) || ts.isImportSpecifier(local))) {
          const from = ts.findAncestor(local, ts.isImportDeclaration).moduleSpecifier.text
          if (from.startsWith('../.bound')) {
            const use = ts.isNamespaceImport(local) ? node.parent : node
            assert(
              use === node || ts.isPropertyAccessExpression(use),
              'Dynamischer UI-Import ' + use.getText(),
            )
            const name = ts.isNamespaceImport(local) ? use.name : node
            const component = resolve(name)?.valueDeclaration
            assert(component, 'Unbekannte UI-Komponente ' + use.getText())
            const path = basename(component.getSourceFile().fileName, '.tsx')
            const shadowed =
              ts.isNamespaceImport(local) && checker.resolveName(name.text, node, ts.SymbolFlags.Value, false)
            const alias = shadowed ? 'Ui' + name.text : name.text
            addImport('@/components/ui/' + path, shadowed ? name.text + ' as ' + alias : name.text)
            return replace(use, alias)
          }
          if (!from.startsWith('.')) {
            addImport(from === 'tanstack-v9' ? '@tanstack/react-table' : from, local.getText())
            return
          }
          assert(target, 'Fehlender Import ' + node.text + ' aus ' + from)
        }
        if (target) {
          const statement = ts.isVariableDeclaration(target) ? target.parent.parent : target
          if (
            ts.isSourceFile(statement.parent) &&
            (ts.isFunctionDeclaration(statement) || ts.isVariableStatement(statement))
          ) {
            include(statement)
            if (target.name.text !== node.text) replace(node, target.name.text)
          }
        }
      }
      ts.forEachChild(node, visit)
    }
    visit(root)
    return code + file.text.slice(offset, root.end)
  }
  if (ts.isPropertyAccessExpression(example)) example = resolve(example).valueDeclaration.initializer
  const main = resolve(example)?.valueDeclaration
  const inline = ts.isArrowFunction(example)
  assert(inline || (main && ts.isFunctionDeclaration(main)), 'Ungültiges Beispiel ' + entry)
  const parameters = (inline ? example : main).parameters
  const needsName = parameters.some(
    (p) => ts.isObjectBindingPattern(p.name) && p.name.elements.some((e) => e.name.text === 'name'),
  )
  let start
  if (inline && parameters.length === 0 && !ts.isBlock(example.body)) {
    const jsx = source(example.body).replace(/\n  /g, '\n')
    start = `export default function Example() {\n  return ${jsx}\n}`
  } else if (!inline && !needsName) {
    include(main)
    start = 'export default ' + declarations.get(main)
    declarations.delete(main)
  } else {
    const component = source(example)
    const props = needsName ? ` name="${entry}"` : ''
    const body = inline ? 'const Demo = ' + component + '\n\n' : ''
    start =
      body + `export default function Example() {\n  return <${inline ? 'Demo' : component}${props} />\n}`
  }
  const rank = (path) => (path === 'react' ? 0 : path.startsWith('@/') ? 2 : 1)
  const lines = [...imports]
    .sort(([a], [b]) => rank(a) - rank(b))
    .map(([path, names]) => {
      const list = [...names].join(', ')
      const block =
        list.length + path.length > 88 ? '\n  ' + [...names].join(',\n  ') + ',\n' : ' ' + list + ' '
      return `import {${block}} from '${path}'`
    })
  return ["'use client'", lines.join('\n'), start, ...declarations.values()].join('\n\n') + '\n'
}
