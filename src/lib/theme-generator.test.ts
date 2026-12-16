import { describe, expect, it } from 'vitest'
import { parseColor } from './color'
import { colorToOklch, elfClassicPalettes } from './palette'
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

  it('uses a non-mono display font in the technical direction and never the slop fonts', () => {
    expect(elfSlopFonts).toContain('Fraunces')
    expect(elfSlopFonts).toContain('Space Grotesk')
    for (const seed of seeds) expect(generateElfTheme({ seed, direction: 'technical' }).fonts.display.category).not.toBe('mono')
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

describe('generateElfTheme with a palette', () => {
  const palettes = elfClassicPalettes.filter((_, i) => i % 2 === 0)
  const hueGap = (a: number, b: number) => Math.min(Math.abs(a - b), 360 - Math.abs(a - b))

  it('passes checkElfTheme for classic palettes in both schemes', () => {
    expect(palettes.length).toBeGreaterThanOrEqual(150)
    for (const p of palettes) {
      for (const scheme of ['light', 'dark'] as const) {
        const result = generateElfTheme({ seed: p.name, palette: p.colors, scheme })
        const check = checkElfTheme(result.theme)
        expect(check.ok, `${p.name} ${scheme}`).toBe(true)
        expect(result.palette).toEqual(p.colors)
      }
    }
  })

  it('takes the primary hue from the most saturated palette colour', () => {
    for (const p of palettes) {
      const best = p.colors.map(c => colorToOklch(c)!).filter(c => c[1] >= 0.05).sort((a, b) => b[1] - a[1])[0]
      if (!best) continue
      const { theme } = generateElfTheme({ seed: 'hue', palette: p.colors })
      const primary = colorToOklch(theme.tokens.primary)!
      expect(hueGap(primary[2], best[2]), p.name).toBeLessThan(12)
    }
  })

  it('keeps a violet primary and adds a note', () => {
    const { theme, notes } = generateElfTheme({ seed: 'v', palette: ['#6d28d9', '#f5f5f4', '#1c1917'] })
    expect(checkElfTheme(theme).ok).toBe(true)
    expect(notes.some(n => n.startsWith('Primary is in the violet band'))).toBe(true)
    expect(notes.some(n => n.startsWith('Palette: 3 colours, primary from #6d28d9'))).toBe(true)
  })

  it('handles greyscale palettes and is deterministic', () => {
    const grey = ['#111111', '#777777', '#eeeeee']
    for (const scheme of ['light', 'dark'] as const) expect(checkElfTheme(generateElfTheme({ seed: 'g', palette: grey, scheme }).theme).ok).toBe(true)
    const a = generateElfTheme({ seed: 'same', palette: elfClassicPalettes[3]!.colors })
    const b = generateElfTheme({ seed: 'same', palette: elfClassicPalettes[3]!.colors })
    expect(elfThemeToCss(a.theme)).toBe(elfThemeToCss(b.theme))
    expect(a.notes).toEqual(b.notes)
  })
})
