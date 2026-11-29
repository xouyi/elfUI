import { existsSync, readdirSync } from 'node:fs'
import { join } from 'node:path'
import { describe, expect, it } from 'vitest'
import { elfThemes } from '../../src/lib/themes'

const root = join(import.meta.dirname, '../..')

// A shipped theme needs its token file, its axe test file and an import in the browser test styles.
describe('shipped themes', () => {
  it('match the theme files', () => {
    const files = readdirSync(join(root, 'src/themes')).map(f => f.replace(/\.css$/, '')).sort()
    expect(files).toEqual([...elfThemes].sort())
  })

  it.each(elfThemes)('%s has an example axe test file', (theme) => {
    expect(existsSync(join(root, `tests/browser/examples/${theme}.test.ts`))).toBe(true)
  })
})
