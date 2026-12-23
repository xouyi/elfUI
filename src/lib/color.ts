/**
 * Browser-safe colour maths and the token pair lists behind the contrast gate. `scripts/contrast.ts` (CI), the docs build and
 * `checkElfTheme()` (runtime, in the theme kit) all import this one file, so they can never disagree. No Node APIs here.
 */

export type RGB = [number, number, number]

export function parseColor(value: string): RGB {
  const v = value.trim()
  const hex = v.match(/^#([0-9a-f]{6}|[0-9a-f]{3})$/i)
  if (hex) {
    const h = hex[1]!.length === 3 ? hex[1]!.replace(/./g, c => c + c) : hex[1]!
    const n = Number.parseInt(h, 16)
    return [(n >> 16) & 255, (n >> 8) & 255, n & 255].map(c => c / 255) as RGB
  }
  const ok = v.match(/^oklch\(\s*([\d.]+)(%?)\s+([\d.]+)\s+([\d.]+)(?:deg)?\s*\)$/)
  if (ok) return oklchToSrgb(ok[2] ? Number(ok[1]) / 100 : Number(ok[1]), Number(ok[3]), Number(ok[4]))
  const rgb = v.match(/^rgb\(\s*(\d+(?:\.\d+)?)[\s,]+(\d+(?:\.\d+)?)[\s,]+(\d+(?:\.\d+)?)\s*\)$/)
  if (rgb) return [Number(rgb[1]), Number(rgb[2]), Number(rgb[3])].map(c => Math.min(1, c / 255)) as RGB
  throw new Error(`Unsupported color: ${value}`)
}

/** OKLCH to linear sRGB without clamping: a channel outside 0..1 means the colour is outside the sRGB gamut. */
export function oklchToLinearSrgb(L: number, C: number, hDeg: number): RGB {
  const h = (hDeg * Math.PI) / 180
  const a = C * Math.cos(h)
  const b = C * Math.sin(h)
  const l = (L + 0.3963377774 * a + 0.2158037573 * b) ** 3
  const m = (L - 0.1055613458 * a - 0.0638541728 * b) ** 3
  const s = (L - 0.0894841775 * a - 1.291485548 * b) ** 3
  const lin: RGB = [
    4.0767416621 * l - 3.3077115913 * m + 0.2309699292 * s,
    -1.2684380046 * l + 2.6097574011 * m - 0.3413193965 * s,
    -0.0041960863 * l - 0.7034186147 * m + 1.707614701 * s,
  ]
  return lin
}

export function oklchToSrgb(L: number, C: number, hDeg: number): RGB {
  const lin = oklchToLinearSrgb(L, C, hDeg)
  const enc = (x: number) => {
    const c = Math.min(1, Math.max(0, x))
    return c <= 0.0031308 ? 12.92 * c : 1.055 * c ** (1 / 2.4) - 0.055
  }
  return lin.map(enc) as RGB
}

export function luminance([r, g, b]: RGB) {
  const f = (c: number) => (c <= 0.03928 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4)
  return 0.2126 * f(r) + 0.7152 * f(g) + 0.0722 * f(b)
}

export function ratio(a: RGB, b: RGB) {
  const [hi, lo] = [luminance(a), luminance(b)].sort((x, y) => y - x) as [number, number]
  return (hi + 0.05) / (lo + 0.05)
}

export const toHex = (c: RGB) => `#${c.map(x => Math.round(x * 255).toString(16).padStart(2, '0')).join('')}`

/** Text pairs need 4.5:1 (WCAG AA). */
export const textPairs: Array<[string, string]> = [
  ['foreground', 'background'],
  ['card-foreground', 'card'],
  ['popover-foreground', 'popover'],
  ['primary-foreground', 'primary'],
  ['primary-foreground', 'primary-hover'], // text on a hovered primary button or badge
  ['secondary-foreground', 'secondary'],
  ['muted-foreground', 'muted'],
  ['muted-foreground', 'background'],
  ['muted-foreground', 'card'],
  ['accent-foreground', 'accent'],
  ['destructive-foreground', 'destructive'],
  ['destructive-text', 'background'], // error text on the page, cards and popovers
  ['destructive-text', 'card'],
  ['destructive-text', 'popover'],
  ['success-foreground', 'success'],
  ['warning-foreground', 'warning'],
  ['info-foreground', 'info'],
  ['success-text', 'background'], // success text and icons on the page, cards and popovers
  ['success-text', 'card'],
  ['success-text', 'popover'],
  ['warning-text', 'background'], // warning text and icons on the page, cards and popovers
  ['warning-text', 'card'],
  ['warning-text', 'popover'],
  ['info-text', 'background'], // info text and icons on the page, cards and popovers
  ['info-text', 'card'],
  ['info-text', 'popover'],
  ['primary', 'background'], // primary used as text (link variant)
  ['panel-foreground', 'panel'], // sidebar and toolbar surface
  ['muted-foreground', 'panel'],
]

/** UI component boundaries need 3:1. */
export const uiPairs: Array<[string, string]> = [
  ['input', 'background'],
  ['ring', 'background'],
  ['primary', 'secondary'], // slider range and thumb border on the unfilled track
  ['chart-1', 'background'],
  ['chart-2', 'background'],
  ['chart-3', 'background'],
  ['chart-4', 'background'],
  ['chart-5', 'background'],
  ['chart-1', 'card'],
  ['chart-2', 'card'],
  ['chart-3', 'card'],
  ['chart-4', 'card'],
  ['chart-5', 'card'],
]

/** Tokens whose value is not a plain color: geometry, the glow strength and the glass tokens (percentage, blur, translucent values). */
export const NON_COLOR_TOKENS = new Set(['radius', 'radius-pill', 'corner', 'rule', 'focus-style', 'leading-body', 'glow', 'overlay', 'field-bg', 'font-sans', 'font-display', 'font-mono', 'glass', 'glass-bg', 'glass-border', 'glass-blur', 'glass-highlight', 'glass-sheen', 'glass-muted-foreground'])

/** Text tokens that must stay readable on the glass surface (`--elf-glass-bg`). */
export const glassTextTokens = ['foreground', 'card-foreground', 'muted-foreground']

/** Worst-case backdrops behind a glass surface: pure black and pure white. */
export const glassBackdrops: Array<[string, RGB]> = [['black', [0, 0, 0]], ['white', [1, 1, 1]]]

/**
 * Resolves `--elf-glass-muted-foreground`, the secondary text colour inside glass surfaces. It must be
 * `color-mix(in srgb, var(--elf-foreground) N%, var(--elf-muted-foreground))`; without it, `muted-foreground` is used.
 */
export function glassMutedForeground(theme: ThemeTokens): RGB {
  const raw = theme.raw['glass-muted-foreground']
  if (!raw) return theme.colors['muted-foreground']!
  const m = raw.match(/^color-mix\(in srgb,\s*var\(--elf-foreground\)\s+([\d.]+)%,\s*var\(--elf-muted-foreground\)\)$/)
  if (!m) throw new Error(`${theme.name}: --elf-glass-muted-foreground must be color-mix(in srgb, var(--elf-foreground) N%, var(--elf-muted-foreground))`)
  const w = Number(m[1]) / 100
  const fg = theme.colors.foreground!
  const mf = theme.colors['muted-foreground']!
  return fg.map((c, i) => c * w + mf[i]! * (1 - w)) as RGB
}

/**
 * Resolves the glass surface of a theme composited over an opaque backdrop. `--elf-glass-bg` must be
 * `color-mix(in oklab, var(--elf-<base>) var(--elf-glass), transparent)`: the base color at the `--elf-glass` percentage
 * as alpha. Compositing is a plain sRGB alpha blend, which is what browsers do for a translucent background.
 */
export function glassSurface(theme: ThemeTokens, backdrop: RGB, withSheen = true): RGB {
  const m = theme.raw['glass-bg']?.match(/^color-mix\(in oklab,\s*var\(--elf-([a-z-]+)\)\s+var\(--elf-glass\),\s*transparent\)$/)
  const alpha = Number.parseFloat(theme.raw.glass ?? '') / 100
  const base = m && theme.colors[m[1]!]
  if (!base || !(alpha > 0 && alpha <= 1)) throw new Error(`${theme.name}: --elf-glass-bg must be color-mix(in oklab, var(--elf-<token>) var(--elf-glass), transparent) with --elf-glass a percentage`)
  const surface = base.map((c, i) => c * alpha + backdrop[i]! * (1 - alpha)) as RGB
  // The sheen gradient is painted over the colour; check its strongest stop (the first rgb(... / a) in the token).
  const sheen = theme.raw['glass-sheen']?.match(/rgb\(\s*([\d.]+)\s+([\d.]+)\s+([\d.]+)\s*\/\s*([\d.]+)\s*\)/)
  if (!sheen || !withSheen) return surface
  const tint = [sheen[1], sheen[2], sheen[3]].map(v => Number(v) / 255)
  const a = Number(sheen[4])
  return surface.map((c, i) => tint[i]! * a + c * (1 - a)) as RGB
}

export interface ThemeTokens {
  /** Theme name (file name without extension). */
  name: string
  /** Colour scheme when the source declares one. */
  scheme?: 'light' | 'dark'
  /** Raw CSS value of every token, in file order, including radius tokens. */
  raw: Record<string, string>
  /** Parsed colors for color tokens only. */
  colors: Record<string, RGB>
}

/** Parses `--elf-<name>: <value>;` declarations of a CSS block into a `ThemeTokens`. Colour tokens must parse, or this throws. */
export function resolveThemeTokens(name: string, raw: Record<string, string>): ThemeTokens {
  const colors: Record<string, RGB> = {}
  for (const [token, value] of Object.entries(raw)) {
    if (!NON_COLOR_TOKENS.has(token)) colors[token] = parseColor(value)
  }
  return { name, raw, colors }
}

/** Extracts the raw `--elf-*` declarations of a theme CSS file, in file order. */
export function parseThemeCss(css: string): Record<string, string> {
  const raw: Record<string, string> = {}
  for (const m of css.matchAll(/--elf-([a-z0-9-]+):\s*([^;]+);/g)) raw[m[1]!] = m[2]!.trim()
  return raw
}

export interface ContrastRow {
  fg: string
  bg: string
  /** `text` (4.5:1), `ui` (3:1) or `glass` (text on the translucent surface, 4.5:1). */
  kind: 'text' | 'ui' | 'glass'
  ratio: number
  min: number
  pass: boolean
  fgHex: string
  bgHex: string
}

/**
 * Every contrast pair of a theme: the text pairs, the UI pairs and the glass checks (text on the glass surface over a pure
 * black and a pure white backdrop, with and without the sheen). Pairs that need a token the theme lacks are skipped
 * (report those with the missing list); a malformed glass token throws.
 */
export function contrastRows(theme: ThemeTokens): ContrastRow[] {
  const tokens = theme.colors
  const rows: ContrastRow[] = []
  const add = (fg: string, bg: string, kind: ContrastRow['kind'], min: number, fgC: RGB, bgC: RGB) => {
    const r = ratio(fgC, bgC)
    rows.push({ fg, bg, kind, ratio: Number(r.toFixed(2)), min, pass: r >= min, fgHex: toHex(fgC), bgHex: toHex(bgC) })
  }
  for (const [pairs, min, kind] of [[textPairs, 4.5, 'text'], [uiPairs, 3, 'ui']] as const) {
    for (const [fg, bg] of pairs) {
      if (tokens[fg] && tokens[bg]) add(fg, bg, kind, min, tokens[fg]!, tokens[bg]!)
    }
  }
  if (!theme.raw['glass-bg'] || !theme.raw.glass) return rows
  for (const [name, backdrop] of glassBackdrops) {
    for (const withSheen of [false, true]) {
      if (withSheen && !theme.raw['glass-sheen']) continue
      const surface = glassSurface(theme, backdrop, withSheen)
      const where = `${name}${withSheen ? ' + sheen' : ''}`
      for (const fg of glassTextTokens) {
        // Inside glass, muted text is --elf-glass-muted-foreground (styles.css remaps the token on [data-glass]).
        const color = fg === 'muted-foreground' ? glassMutedForeground(theme) : tokens[fg]
        if (color) add(fg, `glass-bg over ${where}`, 'glass', 4.5, color, surface)
      }
    }
  }
  return rows
}
