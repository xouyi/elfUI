import { readFileSync } from 'node:fs'
import { join } from 'node:path'
import { describe, expect, it } from 'vitest'
import { parseThemeCss } from './color'
import { themeMeta } from './theme-meta'
import { elfThemes } from './themes'

describe('themeMeta', () => {
  it('has an entry for every theme', () => {
    expect(Object.keys(themeMeta).sort()).toEqual([...elfThemes].sort())
  })

  it.each(elfThemes)('%s matches what its CSS declares', (name) => {
    const css = readFileSync(join(import.meta.dirname, '..', 'themes', `${name}.css`), 'utf8')
    const raw = parseThemeCss(css)
    const meta = themeMeta[name]
    expect([meta.corner, meta.rule, meta.focusStyle, meta.radius]).toEqual([raw.corner, raw.rule, raw['focus-style'], raw.radius])
    expect(meta.scheme).toBe(css.match(/color-scheme:\s*(light|dark)/)?.[1] ?? 'dark')
  })
})
