import { describe, expect, it } from 'vitest'
import { parseColor } from './color'
import { colorToOklch, elfClassicPalettes } from './palette'
import { elfGoogleFontsUrl, elfPageModes, elfSlopFonts, elfSlopHues, elfThemeDirections, elfThemeFonts, generateElfTheme } from './theme-generator'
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

describe('generateElfTheme with a page mode', () => {
  const px = (v: string) => Number.parseFloat(v) * (v.endsWith('rem') ? 16 : 1)
  const readText = ['Source Serif 4', 'Literata', 'Spectral', 'Gelasio', 'Atkinson Hyperlegible', 'Source Sans 3']
  const readDisplay = ['Newsreader', 'Literata', 'Source Serif 4', 'Spectral', 'Gelasio', 'Libre Caslon Text']
  const operateFonts = ['Source Sans 3', 'Public Sans', 'IBM Plex Sans', 'Hanken Grotesk', 'Archivo', 'Schibsted Grotesk', 'Barlow', 'Barlow Condensed', 'Archivo Narrow', 'Saira Condensed']
  const persuadeDisplay = ['Bodoni Moda', 'Instrument Serif', 'Young Serif', 'Bricolage Grotesque', 'Archivo Black', 'Big Shoulders Display']

  it.each(elfPageModes.map(m => m.id))('%s stays inside its limits in every direction and scheme', (mode) => {
    for (const { id } of elfThemeDirections) {
      for (const scheme of ['light', 'dark'] as const) {
        for (let i = 0; i < 20; i++) {
          const { theme, fonts, notes } = generateElfTheme({ seed: `${i}`, direction: id, scheme, mode })
          expect(checkElfTheme(theme).ok).toBe(true)
          expect(notes.some(n => n.startsWith('Mode: '))).toBe(true)
          for (const f of Object.values(fonts)) {
            expect(elfThemeFonts).toContain(f)
            expect(elfSlopFonts).not.toContain(f.family)
          }
          const radius = px(theme.tokens.radius!)
          const glow = Number.parseFloat(theme.tokens.glow!)
          if (mode === 'persuade') {
            expect(persuadeDisplay).toContain(fonts.display.family)
            expect(radius).toBeLessThanOrEqual(16)
            expect(glow).toBeGreaterThanOrEqual(15)
            expect(glow).toBeLessThanOrEqual(35)
          }
          else {
            expect(glow).toBe(0)
            expect(radius).toBeLessThanOrEqual(mode === 'operate' ? 4 : 8)
            if (mode === 'operate') expect(theme.tokens['radius-pill']).toBe(theme.tokens.radius)
            expect(mode === 'operate' ? operateFonts : readDisplay).toContain(fonts.display.family)
            expect(mode === 'operate' ? operateFonts : readText).toContain(fonts.sans.family)
          }
        }
      }
    }
  })

  it('passes checkElfTheme with a palette', () => {
    for (const p of elfClassicPalettes.filter((_, i) => i % 10 === 0)) {
      for (const { id } of elfPageModes) expect(checkElfTheme(generateElfTheme({ seed: p.name, palette: p.colors, mode: id }).theme).ok, `${p.name} ${id}`).toBe(true)
    }
  })

  it('rejects an unknown mode', () => {
    expect(() => generateElfTheme({ mode: 'nope' as never })).toThrow(/Unknown mode/)
  })

  const hash = (value: unknown) => {
    let x = 0x811C9DC5
    for (const c of JSON.stringify(value)) x = Math.imul(x ^ c.charCodeAt(0), 16777619)
    return (x >>> 0).toString(16)
  }
  const pinnedCalls = [
    ...elfThemeDirections.map(({ id }) => ({ seed: 'pin', direction: id })),
    ...['k3v9qa', 'studio', 'a'].map(seed => ({ seed })),
    { seed: 'pin', palette: ['#264653', '#2a9d8f', '#e9c46a'] },
  ]
  /** The result as it was before the shape tokens: without the three keys and their note. */
  const withoutShape = (result: ReturnType<typeof generateElfTheme>) => {
    const { 'corner': _c, 'rule': _r, 'focus-style': _f, ...tokens } = result.theme.tokens
    return { ...result, theme: { ...result.theme, tokens }, notes: result.notes.filter(n => !n.startsWith('Shape language: ')) }
  }

  // Captured before the mode option and the shape tokens existed: adding them must not move any other value.
  it('keeps every earlier value: the old output is a subset of the new one', () => {
    expect(pinnedCalls.map(call => hash(withoutShape(generateElfTheme(call))))).toEqual(
      ['dcd3cc1d', '17ecd3c7', '7d3906dc', '44e4e613', 'e9762e6b', '7632d61d', 'bcd18f4', '626e5e56', 'c794fb19', '4cdb34f9', '9156742a', '2236be42'],
    )
  })

  it('pins the whole output without a mode', () => {
    expect(pinnedCalls.map(call => hash(generateElfTheme(call)))).toEqual(
      ['592b83c4', 'c9a078fc', '4b106cdb', '59026f54', 'a5bde69a', '52c703a', '9835f611', '1c3ea52b', '4a850a1e', '28b4f06e', '22470139', '985b49a5'],
    )
  })
})

describe('generateElfTheme shape tokens', () => {
  const calls = elfThemeDirections.flatMap(({ id }) => [undefined, ...elfPageModes.map(m => m.id)].flatMap(mode =>
    Array.from({ length: 60 }, (_, i) => ({ id, mode, theme: generateElfTheme({ seed: `shape-${i}`, direction: id, mode }).theme })),
  ))
  const where = (c: typeof calls[number]) => `${c.id} ${c.mode} ${JSON.stringify(c.theme.tokens)}`

  it('are valid and end up in the exported CSS', () => {
    for (const { theme } of calls) {
      expect(['round', 'cut', 'square']).toContain(theme.tokens.corner)
      expect(['solid', 'dashed', 'dotted']).toContain(theme.tokens.rule)
      expect(['ring', 'bar']).toContain(theme.tokens['focus-style'])
    }
    const { theme } = generateElfTheme({ seed: 'css' })
    const css = elfThemeToCss(theme)
    for (const token of ['corner', 'rule', 'focus-style'] as const) expect(css).toContain(`--elf-${token}: ${theme.tokens[token]};`)
    expect(checkElfTheme(theme).ok).toBe(true)
  })

  it('follow the page mode', () => {
    for (const c of calls) {
      if (c.mode === 'read') {
        expect(c.theme.tokens.corner, where(c)).not.toBe('cut')
        expect(c.theme.tokens['focus-style'], where(c)).toBe('ring')
      }
      if (c.mode === 'operate') expect(c.theme.tokens.rule, where(c)).toBe('solid')
    }
  })

  it('tie square corners to a radius of 0, and keep cut rare', () => {
    for (const c of calls) {
      const { corner, radius } = c.theme.tokens
      if (corner === 'square') expect(radius, where(c)).toBe('0px')
      // Field and brutalist only ever have radius 0 unless a mode softens them.
      if ((c.id === 'field' || c.id === 'brutalist') && radius === '0px') expect(corner, where(c)).toBe('square')
      if (corner === 'cut') expect(['technical', 'nocturne']).toContain(c.id)
    }
    for (const id of ['technical', 'nocturne']) {
      const free = calls.filter(c => c.id === id && !c.mode)
      const cuts = free.filter(c => c.theme.tokens.corner === 'cut').length
      expect(cuts).toBeGreaterThan(0)
      expect(cuts).toBeLessThan(free.length / 2)
    }
  })
})
