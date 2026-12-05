/**
 * Reads the shipped themes from disk. The colour maths, the pair lists and the glass rules live in `src/lib/color.ts`, shared
 * with the runtime checker (`checkElfTheme`), so CI and the browser can never disagree.
 */
import { readdirSync, readFileSync } from 'node:fs'
import { join } from 'node:path'
import { parseThemeCss, resolveThemeTokens } from '../../src/lib/color'
import type { ThemeTokens } from '../../src/lib/color'

export * from '../../src/lib/color'

/** Reads every `src/themes/*.css` file, sorted by name. */
export function readThemes(root: string): ThemeTokens[] {
  const dir = join(root, 'src', 'themes')
  return readdirSync(dir).filter(f => f.endsWith('.css')).sort().map((file) => {
    const css = readFileSync(join(dir, file), 'utf8')
    const scheme = css.match(/color-scheme:\s*(light|dark)/)?.[1] as 'light' | 'dark' | undefined
    return { ...resolveThemeTokens(file.replace('.css', ''), parseThemeCss(css)), scheme }
  })
}
