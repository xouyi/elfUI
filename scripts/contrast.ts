/**
 * Verifies WCAG contrast for every theme in src/themes/*.css.
 * Text pairs need 4.5:1 (AA); UI component boundaries (input, ring) need 3:1.
 * The pairs and the glass rules live in src/lib/color.ts, shared with the runtime checker `checkElfTheme`.
 * Usage: bun scripts/contrast.ts [--json]
 */
import { join } from 'node:path'
import { elfRequiredTokens } from '../src/lib/theme-kit'
import { contrastRows, readThemes } from './lib/color'

let failed = 0
const results: Record<string, unknown[]> = {}

for (const theme of readThemes(join(import.meta.dirname, '..'))) {
  console.log(`\nTheme: ${theme.name}.css`)
  const missing = elfRequiredTokens.filter(token => !(token in theme.raw))
  if (missing.length) throw new Error(`${theme.name}: missing token(s) ${missing.join(', ')}`)
  const rows = contrastRows(theme)
  for (const row of rows) {
    if (!row.pass) failed++
    const on = row.kind === 'glass' ? `glass over ${row.bg.replace('glass-bg over ', '').padEnd(13)}` : `on ${row.bg.padEnd(11)}`
    console.log(`  ${row.pass ? 'PASS' : 'FAIL'} ${row.kind === 'ui' ? 'ui  ' : 'text'} ${row.fg.padEnd(22)} ${on} ${row.ratio.toFixed(2)}:1 (min ${row.min})  ${row.fgHex} / ${row.bgHex}`)
  }
  results[`${theme.name}.css`] = rows
}

if (process.argv.includes('--json')) console.log(JSON.stringify(results, null, 2))
if (failed) {
  console.error(`\n${failed} pair(s) failed WCAG AA.`)
  process.exit(1)
}
console.log('\nAll pairs pass WCAG AA.')
