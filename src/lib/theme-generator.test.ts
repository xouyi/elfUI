import { describe, expect, it } from 'vitest'
import { parseColor } from './color'
import { elfGoogleFontsUrl, elfSlopFonts, elfSlopHues, elfThemeDirections, generateElfTheme } from './theme-generator'
import { checkElfTheme, elfOptionalTokens, elfRequiredTokens, elfThemeToCss, parseElfThemeCss } from './theme-kit'

function hueOf(hex: string) {
  // Rough sRGB hue is enough to tell violet from the rest.
  const [r, g, b] = parseColor(hex)
  const max = Math.max(r, g, b)
  const min = Math.min(r, g, b)
  if (max - min < 0.08) return undefined
  const h = max === r ? ((g - b) / (max - min)) % 6 : max === g ? (b - r) / (max - min) + 2 : (r - g) / (max - min) + 4
  return (h * 60 + 360) % 360
}

describe('generateElfTheme', () => {
  const seeds = Array.from({ length: 300 }, (_, i) => `seed-${i}`)

  it.each(seeds)('%s passes checkElfTheme', (seed) => {
    const { theme } = generateElfTheme({ seed })
    const report = checkElfTheme(theme)
    expect(report.missing).toEqual([])
    expect(report.invalid).toEqual([])
    expect(report.contrast.filter(row => !row.pass)).toEqual([])
  })

  it('passes in every direction and scheme', () => {
    for (const { id } of elfThemeDirections) {
      for (const scheme of ['light', 'dark'] as const) {
        for (let i = 0; i < 20; i++) expect(checkElfTheme(generateElfTheme({ seed: `${i}`, direction: id, scheme }).theme).ok).toBe(true)
      }
    }
  })

  it('is deterministic for a seed', () => {
    const a = generateElfTheme({ seed: 'k3v9qa' })
    const b = generateElfTheme({ seed: 'k3v9qa' })
    expect(elfThemeToCss(a.theme)).toBe(elfThemeToCss(b.theme))
    expect(a.notes).toEqual(b.notes)
    expect(elfThemeToCss(generateElfTheme({ seed: 'other' }).theme)).not.toBe(elfThemeToCss(a.theme))
  })

  it('honours the direction, scheme and name options', () => {
    const g = generateElfTheme({ seed: 'x', direction: 'swiss', scheme: 'dark', name: 'My Theme' })
    expect(g.direction.id).toBe('swiss')
    expect(g.theme.scheme).toBe('dark')
    expect(g.theme.name).toBe('my-theme')
    expect(generateElfTheme({ seed: 'x', direction: 'field' }).theme.name).toBe('field-x')
    expect(() => generateElfTheme({ direction: 'nope' })).toThrow(/Unknown direction/)
  })

  it('defines only known tokens and survives a CSS round trip', () => {
    const { theme } = generateElfTheme({ seed: 'roundtrip' })
    const known = new Set<string>([...elfRequiredTokens, ...elfOptionalTokens])
    expect(Object.keys(theme.tokens).filter(t => !known.has(t))).toEqual([])
    expect(parseElfThemeCss(elfThemeToCss(theme)).tokens).toEqual(theme.tokens)
  })

  it('never picks a violet primary or a default font', () => {
    for (const seed of seeds) {
      const { theme, fonts } = generateElfTheme({ seed })
      const h = hueOf(theme.tokens.primary)
      if (h !== undefined) expect(h < 250 || h > 300, `${seed}: primary ${theme.tokens.primary}`).toBe(true)
      for (const f of Object.values(fonts)) expect(elfSlopFonts).not.toContain(f.family)
    }
    expect(elfSlopHues).toEqual([265, 310])
  })

  it('keeps sharp directions sharp and puts the family first in the font stacks', () => {
    for (let i = 0; i < 20; i++) {
      const { theme, fonts } = generateElfTheme({ seed: `${i}`, direction: 'field' })
      expect(theme.tokens.radius).toBe('0px')
      expect(theme.tokens['radius-pill']).toBe('0px')
      expect(theme.tokens['font-display']!.startsWith(`"${fonts.display.family}"`)).toBe(true)
    }
  })

  it('builds a Google Fonts URL with each family once', () => {
    const { fonts } = generateElfTheme({ seed: 'x', direction: 'technical' })
    const url = elfGoogleFontsUrl([fonts.display, fonts.sans, fonts.mono])
    expect(url).toMatch(/^https:\/\/fonts\.googleapis\.com\/css2\?family=/)
    expect(url.match(/family=/g)!.length).toBe(new Set([fonts.display.family, fonts.sans.family, fonts.mono.family]).size)
    expect(url).toContain('display=swap')
  })
})
