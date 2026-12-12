/**
 * Rewrites JSX className="semantic ..." to className={classes('semantic ...')}
 * and adds the ui.js import. Leaves template literals / expressions for manual pass.
 */
import fs from 'node:fs'
import path from 'node:path'
import { fileURLToPath } from 'node:url'

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..')
const srcRoot = path.join(root, 'src')

const files = []
const walk = (dir) => {
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const full = path.join(dir, entry.name)
    if (entry.isDirectory()) walk(full)
    else if (entry.name.endsWith('.jsx')) files.push(full)
  }
}
walk(srcRoot)

const importLineFor = (file) => {
  const rel = path.relative(path.dirname(file), path.join(srcRoot, 'ui.js')).replaceAll('\\', '/')
  const spec = rel.startsWith('.') ? rel : `./${rel}`
  return `import { classes } from '${spec}'`
}

for (const file of files) {
  let text = fs.readFileSync(file, 'utf8')
  const original = text

  // Skip if no semantic-looking classNames
  if (!/className=/.test(text)) continue

  let changed = false

  // className="foo bar" → className={classes('foo bar')}
  text = text.replace(/className="([^"{]*)"/g, (full, value) => {
    if (!value.trim()) return full
    // already utility-heavy (has brackets or colon variants) — leave alone if no legacy tokens
    changed = true
    const escaped = value.replace(/\\/g, '\\\\').replace(/'/g, "\\'")
    return `className={classes('${escaped}')}`
  })

  // className={'foo'} or className={"foo"} simple
  text = text.replace(/className=\{['"]([^'"{]+)['"]\}/g, (full, value) => {
    if (full.includes('classes(')) return full
    changed = true
    const escaped = value.replace(/\\/g, '\\\\').replace(/'/g, "\\'")
    return `className={classes('${escaped}')}`
  })

  // Ternaries like: className={cond ? 'a b' : 'a c'}
  text = text.replace(
    /className=\{([^}]*\?[\s\S]*?:[\s\S]*?)\}/g,
    (full, expr) => {
      if (expr.includes('classes(')) return full
      const next = expr.replace(/(['"])([^'"\\]+)\1/g, (m, q, value) => {
        if (!/[a-z-]{3,}/.test(value)) return m
        if (value.includes(' ') || /^[a-z]+(?:-[a-z0-9]+)+$/.test(value)) {
          changed = true
          return `classes('${value.replace(/'/g, "\\'")}')`
        }
        return m
      })
      return `className={${next}}`
    },
  )

  // Template literals: className={`foo ${x} bar`}
  text = text.replace(/className=\{`([^`]*)`\}/g, (full, tmpl) => {
    if (full.includes('classes(')) return full
    // Convert to classes(`...`) so static tokens still map
    changed = true
    return `className={classes(\`${tmpl}\`)}`
  })

  if (!changed && text === original) continue

  if (!text.includes("from './ui.js'") && !text.includes("from '../ui.js'") && !text.includes("from '../../ui.js'")) {
    // insert after last import
    const importLine = importLineFor(file)
    if (/^import .+$/m.test(text)) {
      let lastImportEnd = 0
      const importRe = /^import[\s\S]*? from ['"][^'"]+['"].*$/gm
      let m
      while ((m = importRe.exec(text))) {
        lastImportEnd = m.index + m[0].length
      }
      text = `${text.slice(0, lastImportEnd)}\n${importLine}${text.slice(lastImportEnd)}`
    } else {
      text = `${importLine}\n${text}`
    }
  }

  // Expand classes() for template strings that include dynamic parts — classes already supports strings
  // Update classes() to accept template result strings with unmapped utilities left as-is (already does)

  fs.writeFileSync(file, text)
  console.log('updated', path.relative(root, file))
}

console.log('done', files.length, 'jsx files scanned')
