/**
 * Rule-based random themes. A seed picks a design direction first, and the direction constrains everything else: the font
 * pair, the corner radius, the hue families of the one accent colour, how tinted the neutrals are, the glow and the glass.
 * Randomness only fills in values inside those rules, so two shuffles look different from each other but never like the
 * generic default (violet gradient, Inter, 12px corners on everything, glow on every surface).
 *
 * Each direction also has a shape character, written to the `--elf-corner`, `--elf-rule` and `--elf-focus-style` tokens.
 *
 * ```ts
 * const { theme, seed, direction, fonts } = generateElfTheme({ seed: 'k3v9qa' })
 * elfThemeToCss(theme) // same seed, same theme
 * ```
 *
 * Every generated theme passes `checkElfTheme()`: after the rules pick the colours, a repair pass moves the lightness of any
 * failing token (or raises the glass opacity) until all WCAG 2.2 AA pairs pass.
 */
import type { RGB } from './color'
import type { ElfThemeDefinition, ElfThemeTokens } from './theme-kit'
import { luminance, oklchToLinearSrgb, oklchToSrgb, toHex } from './color'
import { colorToOklch, normalizeColor } from './palette'
import { checkElfTheme, defineElfTheme } from './theme-kit'

type Scheme = 'light' | 'dark'
type Range = readonly [number, number]

/** Font roles decide the fallback stack. */
export type ElfFontCategory = 'sans' | 'serif' | 'condensed' | 'mono' | 'rounded'

export interface ElfFontChoice {
  /** The family name, as on Google Fonts and Fontsource. */
  family: string
  category: ElfFontCategory
  /** Weights the family ships, for a Google Fonts URL (`400;700`). */
  weights: string
  /** The value of the `--elf-font-*` token: the family and a system fallback stack of the same category. */
  stack: string
}

export interface ElfThemeDirection {
  id: string
  label: string
  /** One sentence: what the direction is for and what it looks like. */
  summary: string
}

/** The job of the page the theme is for (see the anti-slop guide). */
export type ElfPageMode = 'operate' | 'read' | 'persuade'

export interface GenerateElfThemeOptions {
  /** Any string. The same seed (with the same options) always gives the same theme. Random when left out. */
  seed?: string
  /** The `data-theme` name. Defaults to `<direction>-<seed>`, lowercased. */
  name?: string
  /** Force a colour scheme; by default the direction picks one (some directions are dark or light only). */
  scheme?: Scheme
  /** Force a direction by id (see `elfThemeDirections`); random by default. */
  direction?: string
  /**
   * Colours from a palette (hex, `rgb()` or `oklch()`), for example from `parseElfPalette()`. The most saturated colour becomes the
   * primary, the least saturated tints the neutrals, the rest feed the chart colours, and the direction and scheme follow the
   * palette's mood unless forced. Violet colours are kept (you chose them) and only noted. Always passes `checkElfTheme()`.
   */
  palette?: string[]
  /**
   * Bias the theme toward one page mode (see `elfPageModes`): the fonts, corners, glow, glass and surface colour of the
   * chosen direction are narrowed or widened. Left out, the direction's own rules apply unchanged.
   */
  mode?: ElfPageMode
}

export interface ElfGeneratedTheme {
  theme: ElfThemeDefinition
  seed: string
  direction: ElfThemeDirection
  fonts: { sans: ElfFontChoice, display: ElfFontChoice, mono: ElfFontChoice }
  /** Human-readable decisions, for example `Primary: oxblood red, hue 24°, chroma 0.12`. */
  notes: string[]
  /** The input palette normalised to `#rrggbb`, when one was given. */
  palette?: string[]
}

/** Hues the generator never uses for the accent colour: the indigo-violet-purple band of the generic AI default. */
export const elfSlopHues: Range = [265, 310]

/** Fonts the generator never picks: the defaults that make interfaces look interchangeable. */
export const elfSlopFonts = ['Inter', 'Roboto', 'Open Sans', 'Poppins', 'Montserrat', 'Lato', 'Arial', 'Helvetica', 'Fraunces', 'Space Grotesk'] as const

const fallbacks: Record<ElfFontCategory, string> = {
  sans: 'ui-sans-serif, system-ui, -apple-system, "Segoe UI", Roboto, "Helvetica Neue", Arial, sans-serif',
  rounded: 'ui-rounded, ui-sans-serif, system-ui, -apple-system, "Segoe UI", Roboto, "Helvetica Neue", Arial, sans-serif',
  serif: '"Iowan Old Style", "Palatino Linotype", Georgia, serif',
  condensed: '"Arial Narrow", "Roboto Condensed", ui-sans-serif, system-ui, sans-serif',
  mono: 'ui-monospace, "SF Mono", Menlo, Consolas, "Liberation Mono", monospace',
}

function font(family: string, category: ElfFontCategory, weights = '400;700'): ElfFontChoice {
  return { family, category, weights, stack: `"${family}", ${fallbacks[category]}` }
}

const F = {
  // serif
  newsreader: font('Newsreader', 'serif'),
  instrumentSerif: font('Instrument Serif', 'serif', '400'),
  sourceSerif: font('Source Serif 4', 'serif'),
  bodoni: font('Bodoni Moda', 'serif'),
  spectral: font('Spectral', 'serif'),
  literata: font('Literata', 'serif'),
  youngSerif: font('Young Serif', 'serif', '400'),
  gelasio: font('Gelasio', 'serif'),
  caslon: font('Libre Caslon Text', 'serif'),
  // sans
  sourceSans: font('Source Sans 3', 'sans'),
  instrumentSans: font('Instrument Sans', 'sans'),
  publicSans: font('Public Sans', 'sans'),
  plexSans: font('IBM Plex Sans', 'sans'),
  hanken: font('Hanken Grotesk', 'sans'),
  schibsted: font('Schibsted Grotesk', 'sans'),
  archivo: font('Archivo', 'sans'),
  barlow: font('Barlow', 'sans'),
  workSans: font('Work Sans', 'sans'),
  atkinson: font('Atkinson Hyperlegible', 'sans'),
  albert: font('Albert Sans', 'sans'),
  onest: font('Onest', 'sans'),
  bricolage: font('Bricolage Grotesque', 'sans'),
  dmSans: font('DM Sans', 'sans'),
  figtree: font('Figtree', 'rounded'),
  nunito: font('Nunito', 'rounded'),
  nunitoSans: font('Nunito Sans', 'rounded'),
  // condensed
  barlowCondensed: font('Barlow Condensed', 'condensed'),
  bigShoulders: font('Big Shoulders Display', 'condensed'),
  archivoNarrow: font('Archivo Narrow', 'condensed'),
  sairaCondensed: font('Saira Condensed', 'condensed'),
  // mono
  jetbrains: font('JetBrains Mono', 'mono'),
  plexMono: font('IBM Plex Mono', 'mono'),
  spaceMono: font('Space Mono', 'mono'),
  archivoBlack: font('Archivo Black', 'sans', '400'),
  martian: font('Martian Mono', 'mono'),
  dmMono: font('DM Mono', 'mono', '400;500'),
  firaCode: font('Fira Code', 'mono'),
}

/** Every font the generator can pick, for editors that let people swap one. None is in `elfSlopFonts`. */
export const elfThemeFonts: readonly ElfFontChoice[] = Object.values(F)

const monos = [F.jetbrains, F.plexMono, F.spaceMono, F.martian, F.firaCode]

interface DirectionRules extends ElfThemeDirection {
  /** Weight of `dark`; the rest is `light`. */
  dark: number
  /** `[display, sans]` pairs. */
  pairs: Array<[ElfFontChoice, ElfFontChoice]>
  radius: string[]
  /** `true`: pills are round (9999px). `false`: pills follow the radius, so badges and switches stay square. */
  roundPills: boolean
  /** Hue families of the primary colour, in OKLCH degrees, and the chroma range. */
  hues: Range[]
  chroma: Range
  /** Hue of the neutrals: a range, or `primary` to tint them toward the accent. */
  neutralHue: Range | 'primary'
  neutralChroma: Range
  backgroundL: { dark: Range, light: Range }
  glow: Range
  glass: Range
  blur: Range
  /** Chance that the surfaces are coloured (sand, sage, sky, navy, oxblood…) instead of near-neutral. */
  tint?: { chance: number, chroma: Range }
  /** Borders and input outlines close to the text colour: the hard-edged, printed look. */
  hardBorders?: boolean
  /** Glass border tinted with the primary colour instead of white. */
  tintedGlass?: boolean
  shape: ShapeRules
}

interface ShapeRules {
  /** A radius of 0 gives `square` corners; otherwise the corners stay `round`. */
  square?: boolean
  /** Chance of `cut` corners. Rare on purpose. */
  cut?: number
  rule: 'solid' | 'dashed' | 'dotted'
  /** Chance of `dashed` rules instead of `rule`. */
  dashed?: number
  focus: 'ring' | 'bar'
}

const directions: DirectionRules[] = [
  {
    id: 'editorial',
    label: 'Editorial',
    summary: 'Reading-first: a serif display face, ink colours, warm paper neutrals and tight corners.',
    dark: 0.5,
    pairs: [[F.literata, F.sourceSans], [F.newsreader, F.instrumentSans], [F.instrumentSerif, F.publicSans], [F.sourceSerif, F.sourceSans], [F.bodoni, F.workSans], [F.spectral, F.atkinson]],
    radius: ['0px', '2px', '4px'],
    roundPills: false,
    hues: [[18, 32], [145, 165], [232, 250], [40, 55], [195, 210], [345, 358]],
    chroma: [0.09, 0.14],
    neutralHue: [60, 85],
    neutralChroma: [0.006, 0.016],
    backgroundL: { dark: [0.16, 0.2], light: [0.975, 0.99] },
    glow: [0, 8],
    glass: [72, 80],
    blur: [16, 22],
    shape: { rule: 'solid', focus: 'ring' },
  },
  {
    id: 'field',
    label: 'Field',
    summary: 'Built for the workshop, the warehouse and the outdoors: condensed type, square corners and one loud signal colour on near-black.',
    dark: 0.7,
    pairs: [[F.barlowCondensed, F.barlow], [F.bigShoulders, F.archivo], [F.archivoNarrow, F.publicSans], [F.sairaCondensed, F.plexSans]],
    radius: ['0px'],
    roundPills: false,
    hues: [[85, 100], [45, 62], [118, 132], [22, 30], [200, 215]],
    chroma: [0.16, 0.2],
    neutralHue: [0, 360],
    neutralChroma: [0, 0.006],
    backgroundL: { dark: [0.13, 0.17], light: [0.975, 0.99] },
    glow: [15, 35],
    glass: [72, 80],
    blur: [12, 18],
    tintedGlass: true,
    shape: { square: true, rule: 'dashed', focus: 'bar' },
  },
  {
    id: 'technical',
    label: 'Technical',
    summary: 'For dashboards and tools: a sans or condensed display face with monospace for code, neutrals tinted toward one acid accent, almost square corners.',
    dark: 1,
    pairs: [[F.archivo, F.plexSans], [F.schibsted, F.hanken], [F.sairaCondensed, F.albert], [F.archivoNarrow, F.plexSans], [F.hanken, F.dmSans]],
    radius: ['0px', '2px', '3px'],
    roundPills: false,
    hues: [[140, 152], [190, 205], [70, 85], [340, 355]],
    chroma: [0.13, 0.19],
    neutralHue: 'primary',
    neutralChroma: [0.008, 0.02],
    backgroundL: { dark: [0.13, 0.16], light: [0.975, 0.99] },
    glow: [20, 35],
    glass: [74, 82],
    blur: [10, 16],
    tintedGlass: true,
    shape: { square: true, cut: 0.3, rule: 'solid', dashed: 0.35, focus: 'bar' },
  },
  {
    id: 'humanist',
    label: 'Humanist',
    summary: 'Friendly without being childish: rounded or soft-serif type, earthy muted colours and generous corners.',
    dark: 0.5,
    pairs: [[F.nunito, F.nunitoSans], [F.youngSerif, F.dmSans], [F.figtree, F.figtree], [F.gelasio, F.atkinson], [F.bricolage, F.albert]],
    radius: ['0.625rem', '0.75rem', '1rem'],
    roundPills: true,
    hues: [[35, 50], [140, 165], [185, 200], [72, 85], [340, 355]],
    chroma: [0.07, 0.12],
    neutralHue: [50, 80],
    neutralChroma: [0.01, 0.022],
    backgroundL: { dark: [0.17, 0.21], light: [0.97, 0.985] },
    glow: [5, 15],
    glass: [68, 78],
    blur: [18, 26],
    shape: { rule: 'solid', focus: 'ring' },
  },
  {
    id: 'swiss',
    label: 'Swiss',
    summary: 'Civic and plain: one grotesk family in two weights, pure neutrals, a strong red or cobalt, almost no radius.',
    dark: 0.45,
    pairs: [[F.schibsted, F.schibsted], [F.hanken, F.hanken], [F.archivo, F.archivo], [F.publicSans, F.publicSans], [F.onest, F.onest]],
    radius: ['0px', '0.125rem', '0.25rem'],
    roundPills: false,
    hues: [[24, 30], [250, 262], [55, 65], [150, 160], [210, 225]],
    chroma: [0.17, 0.22],
    neutralHue: [0, 360],
    neutralChroma: [0, 0.004],
    backgroundL: { dark: [0.15, 0.18], light: [0.985, 1] },
    glow: [0, 5],
    glass: [74, 82],
    blur: [14, 20],
    shape: { square: true, rule: 'solid', focus: 'ring' },
  },
  {
    id: 'archive',
    label: 'Archive',
    summary: 'Paper and typewriter: warm tinted backgrounds, a serif or mono display face, sepia or teal ink and square corners.',
    dark: 0.45,
    pairs: [[F.plexMono, F.sourceSerif], [F.caslon, F.publicSans], [F.dmMono, F.literata], [F.newsreader, F.plexSans]],
    radius: ['0px', '2px'],
    roundPills: false,
    hues: [[45, 60], [180, 200], [20, 30], [140, 155], [235, 252]],
    chroma: [0.06, 0.1],
    neutralHue: [70, 90],
    neutralChroma: [0.018, 0.032],
    backgroundL: { dark: [0.17, 0.2], light: [0.94, 0.965] },
    glow: [0, 6],
    glass: [74, 82],
    blur: [16, 22],
    shape: { rule: 'dotted', focus: 'ring' },
  },
  {
    id: 'nocturne',
    label: 'Nocturne',
    summary: 'After hours: deep coloured backgrounds (navy, forest, oxblood, teal) instead of black, a high-contrast serif and a warm metal accent.',
    dark: 1,
    pairs: [[F.caslon, F.instrumentSans], [F.bodoni, F.publicSans], [F.instrumentSerif, F.hanken], [F.spectral, F.sourceSans], [F.youngSerif, F.albert]],
    radius: ['2px', '4px', '0.375rem'],
    roundPills: false,
    hues: [[78, 95], [50, 62], [160, 175], [10, 22]],
    chroma: [0.09, 0.14],
    neutralHue: [0, 360],
    neutralChroma: [0.004, 0.01],
    backgroundL: { dark: [0.18, 0.24], light: [0.975, 0.99] },
    glow: [6, 16],
    glass: [72, 80],
    blur: [18, 26],
    tint: { chance: 1, chroma: [0.035, 0.06] },
    shape: { cut: 0.25, rule: 'solid', focus: 'bar' },
  },
  {
    id: 'brutalist',
    label: 'Brutalist',
    summary: 'Printed poster: coloured paper, borders as dark as the text, heavy grotesk or mono type, square corners and one loud colour.',
    dark: 0.25,
    pairs: [[F.archivoBlack, F.schibsted], [F.schibsted, F.schibsted], [F.archivoBlack, F.plexMono], [F.spaceMono, F.schibsted], [F.bigShoulders, F.workSans]],
    radius: ['0px'],
    roundPills: false,
    hues: [[25, 35], [95, 108], [140, 150], [235, 255], [345, 358], [55, 65]],
    chroma: [0.17, 0.22],
    neutralHue: [0, 360],
    neutralChroma: [0, 0.01],
    backgroundL: { dark: [0.16, 0.2], light: [0.92, 0.96] },
    glow: [0, 4],
    glass: [80, 88],
    blur: [8, 12],
    tint: { chance: 0.85, chroma: [0.035, 0.07] },
    hardBorders: true,
    shape: { square: true, rule: 'solid', focus: 'bar' },
  },
]

/** Background colour families for tinted surfaces: blush, sand, butter, sage, mint, sky, navy, rose. Never violet. */
const surfaceHues: Range[] = [[15, 35], [60, 80], [90, 105], [135, 160], [175, 200], [215, 250], [345, 360]]
/** Default chance of coloured surfaces per direction, when the direction does not set `tint`. */
const defaultTint = { chance: 0.3, chroma: [0.02, 0.04] as Range }

/** The directions `generateElfTheme()` chooses from. */
export const elfThemeDirections: readonly ElfThemeDirection[] = directions.map(({ id, label, summary }) => ({ id, label, summary }))

// ---- page modes: each one narrows or widens the dials of whichever direction was chosen

/** The page modes `generateElfTheme({ mode })` accepts, matching the table in the anti-slop guide. */
export const elfPageModes: ReadonlyArray<{ id: ElfPageMode, label: string, summary: string }> = [
  { id: 'operate', label: 'Operate', summary: 'Apps and tools: sans or condensed type, tight corners, no glow, near-neutral surfaces.' },
  { id: 'read', label: 'Read', summary: 'Long-form: serif or humanist text type, the calmest surfaces, no glow, moderate corners.' },
  { id: 'persuade', label: 'Persuade', summary: 'Landing and pricing: expressive display type, a stronger primary, room for rounder corners and glow.' },
]

type Pair = [ElfFontChoice, ElfFontChoice]

/** A direction keeps its font pairs that suit the mode; when none does, the mode's own pairs replace them. */
const modeFonts: Record<ElfPageMode, { display: ElfFontChoice[], text: ElfFontChoice[], fallback: Pair[] }> = {
  operate: {
    display: [F.sourceSans, F.publicSans, F.plexSans, F.hanken, F.archivo, F.schibsted, F.barlowCondensed, F.archivoNarrow, F.sairaCondensed],
    text: [F.sourceSans, F.publicSans, F.plexSans, F.hanken, F.archivo, F.schibsted, F.barlow],
    fallback: [[F.plexSans, F.plexSans], [F.publicSans, F.publicSans], [F.sourceSans, F.sourceSans], [F.hanken, F.hanken]],
  },
  read: {
    display: [F.newsreader, F.literata, F.sourceSerif, F.spectral, F.gelasio, F.caslon],
    text: [F.sourceSerif, F.literata, F.spectral, F.gelasio, F.atkinson, F.sourceSans],
    fallback: [[F.newsreader, F.sourceSerif], [F.literata, F.literata], [F.sourceSerif, F.sourceSerif], [F.gelasio, F.atkinson]],
  },
  persuade: {
    display: [F.bodoni, F.instrumentSerif, F.youngSerif, F.bricolage, F.archivoBlack, F.bigShoulders],
    text: elfThemeFonts.filter(f => f.category !== 'mono'),
    fallback: [[F.instrumentSerif, F.publicSans], [F.bricolage, F.albert], [F.archivoBlack, F.schibsted], [F.bodoni, F.workSans], [F.youngSerif, F.dmSans]],
  },
}

const radiusPx = (value: string) => Number.parseFloat(value) * (value.endsWith('rem') ? 16 : 1)
const capped = ([min, max]: Range, cap: number): Range => [Math.min(min, cap), Math.min(max, cap)]
const clampRadius = (list: string[], min: number, max: number) => list.map((r) => {
  const px = radiusPx(r)
  return px < min ? `${min}px` : px > max ? `${max}px` : r
})

function forMode(rules: DirectionRules, mode: ElfPageMode): DirectionRules {
  const { display, text, fallback } = modeFonts[mode]
  const own = rules.pairs.filter(([d, t]) => display.includes(d) && text.includes(t))
  const pairs = own.length ? own : fallback
  if (mode === 'persuade') {
    const square = rules.radius.every(r => radiusPx(r) === 0)
    return {
      ...rules,
      pairs,
      radius: square ? rules.radius : [...rules.radius, '0.75rem', '1rem'],
      chroma: [Math.max(rules.chroma[0] + 0.03, 0.14), Math.min(Math.max(rules.chroma[1] + 0.03, 0.18), 0.23)],
      glow: [Math.max(rules.glow[0], 15), Math.max(rules.glow[1], 30)],
    }
  }
  const operate = mode === 'operate'
  return {
    ...rules,
    pairs,
    radius: operate ? clampRadius(rules.radius, 0, 4) : clampRadius(rules.radius, 2, 8),
    roundPills: !operate && rules.roundPills,
    chroma: capped(rules.chroma, operate ? 0.16 : 0.12),
    neutralChroma: capped(rules.neutralChroma, operate ? 0.008 : 0.012),
    tint: { chance: 0, chroma: [0, 0] },
    hardBorders: false,
    glow: [0, 0],
    glass: operate ? [84, 90] : [88, 94],
    blur: [8, 12],
  }
}

// ---- shape language

/** Draws from its own stream, so adding it moved none of the colour, type, radius or glow picks. */
function shapeOf({ shape }: DirectionRules, mode: ElfPageMode | undefined, radius: string, key: string) {
  const stream = random(`${key}|shape`)
  const cut = stream.next() < (shape.cut ?? 0)
  const dashed = stream.next() < (shape.dashed ?? 0)
  // Read stays calm (no cut, no bar); Operate keeps its rules solid; Persuade follows the direction.
  return {
    corner: cut && mode !== 'read' ? 'cut' : shape.square && radiusPx(radius) === 0 ? 'square' : 'round',
    rule: mode === 'operate' ? 'solid' : dashed ? 'dashed' : shape.rule,
    focus: mode === 'read' ? 'ring' : shape.focus,
  }
}

// ---- seeded randomness: cyrb53-style string hash into a mulberry32 generator

function hash(text: string): number {
  let h1 = 0xDEADBEEF
  let h2 = 0x41C6CE57
  for (let i = 0; i < text.length; i++) {
    const c = text.charCodeAt(i)
    h1 = Math.imul(h1 ^ c, 2654435761)
    h2 = Math.imul(h2 ^ c, 1597334677)
  }
  h1 = Math.imul(h1 ^ (h1 >>> 16), 2246822507) ^ Math.imul(h2 ^ (h2 >>> 13), 3266489909)
  return h1 >>> 0
}

function random(seed: string) {
  let a = hash(seed)
  const next = () => {
    a = (a + 0x6D2B79F5) | 0
    let t = Math.imul(a ^ (a >>> 15), 1 | a)
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296
  }
  return {
    next,
    between: ([min, max]: Range) => min + (max - min) * next(),
    pick: <T>(list: readonly T[]): T => list[Math.floor(next() * list.length)]!,
  }
}

/** A short random seed, `[a-z0-9]{6}`. */
export function randomElfThemeSeed(): string {
  return Math.floor(Math.random() * 36 ** 6).toString(36).padStart(6, '0')
}

// ---- colour helpers

type Lch = [number, number, number]

const clamp = (v: number, min = 0, max = 1) => Math.min(max, Math.max(min, v))

/** OKLCH to sRGB, lowering the chroma until the colour fits the gamut (keeps the hue instead of clipping it). */
function rgbOf([L, C, h]: Lch): RGB {
  let c = C
  const fits = () => oklchToLinearSrgb(L, c, h).every(x => x >= -1e-4 && x <= 1 + 1e-4)
  while (c > 0 && !fits()) c = Math.max(0, c - 0.004)
  return oklchToSrgb(L, c, h)
}

const hexOf = (lch: Lch) => toHex(rgbOf(lch))
const rgbTriplet = (rgb: RGB) => rgb.map(c => Math.round(c * 255)).join(' ')

function inSlopBand(h: number) {
  const x = ((h % 360) + 360) % 360
  return x >= elfSlopHues[0] && x <= elfSlopHues[1]
}

function hueName(h: number): string {
  const x = ((h % 360) + 360) % 360
  const names: Array<[number, string]> = [
    [12, 'rose'], [35, 'red'], [52, 'vermilion'], [68, 'orange'], [88, 'amber'], [108, 'yellow'], [132, 'chartreuse'],
    [168, 'green'], [188, 'jade'], [210, 'teal'], [235, 'cyan'], [265, 'blue'], [310, 'violet'], [345, 'magenta'], [361, 'rose'],
  ]
  return names.find(([max]) => x < max)![1]
}

// ---- the generator

const colorTokens = [
  'background', 'foreground', 'card', 'card-foreground', 'popover', 'popover-foreground',
  'primary', 'primary-foreground', 'primary-hover', 'secondary', 'secondary-foreground',
  'muted', 'muted-foreground', 'accent', 'accent-foreground',
  'destructive', 'destructive-foreground', 'destructive-text',
  'success', 'success-foreground', 'success-text',
  'warning', 'warning-foreground', 'warning-text',
  'info', 'info-foreground', 'info-text',
  'border', 'input', 'outline', 'field', 'ring',
  'chart-1', 'chart-2', 'chart-3', 'chart-4', 'chart-5',
] as const

/** Generates a theme from a seed and a set of design rules. See the module comment. */
export function generateElfTheme(options: GenerateElfThemeOptions = {}): ElfGeneratedTheme {
  const seed = options.seed?.trim() || randomElfThemeSeed()
  const palette = [...new Set((options.palette ?? []).map(c => normalizeColor(c)).filter((c): c is string => !!c))]
  const pal = palette.map(hex => ({ hex, lch: colorToOklch(hex)! }))
  const key = `${seed}|${options.direction ?? ''}|${options.scheme ?? ''}${palette.length ? `|${palette.join('')}` : ''}`
  const rnd = random(key)

  const forced = options.direction ? directions.find(d => d.id === options.direction) : undefined
  if (options.direction && !forced) throw new Error(`Unknown direction "${options.direction}". Use one of: ${directions.map(d => d.id).join(', ')}.`)
  const meanL = pal.length ? pal.reduce((sum, p) => sum + p.lch[0], 0) / pal.length : 0.5
  const meanC = pal.length ? pal.reduce((sum, p) => sum + p.lch[1], 0) / pal.length : 0
  const moodIds = meanC > 0.14 ? ['field', 'swiss', 'technical'] : meanC < 0.07 ? ['editorial', 'archive'] : ['humanist', 'editorial', 'swiss']
  const mode = options.mode ? elfPageModes.find(m => m.id === options.mode) : undefined
  if (options.mode && !mode) throw new Error(`Unknown mode "${options.mode}". Use one of: ${elfPageModes.map(m => m.id).join(', ')}.`)
  const base = forced ?? (pal.length ? rnd.pick(directions.filter(d => moodIds.includes(d.id))) : rnd.pick(directions))
  const rules = mode ? forMode(base, mode.id) : base
  const schemeRoll = rnd.next()
  // With a palette, pick the scheme its accent survives unchanged in: a light accent reads on dark, a deep one on light.
  const accentL = pal.filter(p => p.lch[1] >= 0.05).sort((a, b) => b.lch[1] - a.lch[1])[0]?.lch[0]
  const paletteScheme = (): Scheme => {
    if (rules.dark === 1) return 'dark'
    if (accentL !== undefined && accentL >= 0.64) return 'dark'
    if (accentL !== undefined && accentL <= 0.55) return 'light'
    return meanL < 0.5 || schemeRoll < rules.dark * 0.4 ? 'dark' : 'light'
  }
  const scheme: Scheme = options.scheme ?? (pal.length ? paletteScheme() : (schemeRoll < rules.dark ? 'dark' : 'light'))
  const dark = scheme === 'dark'

  // Type
  const [display, sans] = rnd.pick(rules.pairs)
  const mono = rnd.pick(monos)

  // Shape
  const radius = rnd.pick(rules.radius)
  // Persuade also allows round pills once the corners are already soft.
  const roundPills = rules.roundPills || (mode?.id === 'persuade' && radiusPx(radius) >= 8)
  const pill = roundPills ? '9999px' : radius
  const glow = Math.round(rnd.between(rules.glow))
  const shape = shapeOf(rules, mode?.id, radius, key)
  let glass = Math.round(rnd.between(rules.glass))
  const blur = Math.round(rnd.between(rules.blur))

  // Colour: one accent, everything else neutral
  let hue = rnd.between(rnd.pick(rules.hues))
  if (inSlopBand(hue)) hue = hue < 287 ? elfSlopHues[0] - 5 : elfSlopHues[1] + 5
  let chroma = rnd.between(rules.chroma)
  let nHue = rules.neutralHue === 'primary' ? hue : rnd.between(rules.neutralHue)
  let nC = rnd.between(rules.neutralChroma)
  const tint = rules.tint ?? (rules.id === 'technical' ? undefined : defaultTint)
  if (tint && rnd.next() < tint.chance) {
    nHue = rnd.between(rnd.pick(surfaceHues))
    nC = rnd.between(tint.chroma)
  }
  let bgL = rnd.between(rules.backgroundL[scheme])

  // A palette overrides the random picks: accent, neutral tint and background come from its colours.
  let primarySource: { hex: string, lch: Lch } | undefined
  if (pal.length) {
    primarySource = pal.filter(p => p.lch[1] >= 0.05).sort((a, b) => b.lch[1] - a.lch[1])[0]
    if (primarySource) {
      hue = primarySource.lch[2]
      chroma = primarySource.lch[1]
    }
    const minC = Math.min(...pal.map(p => p.lch[1]))
    const quiet = pal.filter(p => p.lch[1] <= minC + 0.02).sort((a, b) => (dark ? a.lch[0] - b.lch[0] : b.lch[0] - a.lch[0]))[0]!
    nHue = quiet.lch[2]
    nC = clamp(quiet.lch[1], 0, mode && mode.id !== 'persuade' ? rules.neutralChroma[1] : 0.03)
    const extreme = dark ? pal.reduce((a, b) => (b.lch[0] < a.lch[0] ? b : a)) : pal.reduce((a, b) => (b.lch[0] > a.lch[0] ? b : a))
    if (dark && extreme.lch[0] < 0.25) bgL = clamp(extreme.lch[0], 0.1, 0.24)
    else if (!dark && extreme.lch[0] > 0.93) bgL = clamp(extreme.lch[0], 0.93, 1)
  }
  const n = (L: number, cScale = 1): Lch => [clamp(L), Math.min(nC * cScale, 0.07), nHue]
  const step = (d: number) => clamp(dark ? bgL + d : bgL - d) // away from the background

  const T: Record<string, Lch> = {}
  T.background = n(bgL)
  T.card = dark ? n(bgL + 0.03) : n(Math.min(1, bgL + 0.02), 0.5)
  T.popover = T.card
  T.foreground = dark ? n(0.97, 0.5) : n(0.19, 1.5)
  T['card-foreground'] = T.foreground
  T['popover-foreground'] = T.foreground
  T['secondary-foreground'] = T.foreground
  T['accent-foreground'] = T.foreground
  T.secondary = n(step(0.07))
  T.muted = n(step(0.06))
  T.accent = n(step(0.1))
  T['muted-foreground'] = n(dark ? 0.74 : 0.48, 2)
  T.border = rules.hardBorders ? n(dark ? 0.82 : 0.24) : n(step(0.11))
  T.input = rules.hardBorders ? T.border : n(step(dark ? 0.3 : 0.38))
  T.outline = n(step(0.18))
  T.field = T.input

  // Yellows and ambers only look like themselves near the top of the lightness range.
  const yellowish = hue >= 65 && hue <= 115
  // A palette accent starts at its own lightness; the repair pass only moves it as far as contrast needs.
  T.primary = primarySource ? [dark ? Math.max(primarySource.lch[0], 0.6) : Math.min(primarySource.lch[0], 0.62), chroma, hue] : [dark ? (yellowish ? 0.87 : 0.7) : 0.5, chroma, hue]
  T.ring = T.primary
  T['primary-foreground'] = dark ? n(0.16) : n(0.99, 0.3)
  T['primary-hover'] = [T.primary[0] - 0.05, chroma, hue]

  // Status colours keep their conventional hues; only their strength follows the theme.
  const statusChroma = clamp(chroma * 0.6 + 0.07, 0.1, 0.18)
  const status: Record<string, [number, number, number]> = {
    // hue, fill lightness dark, fill lightness light
    destructive: [27, 0.6, 0.55],
    success: [148, 0.7, 0.5],
    warning: [78, 0.8, 0.79],
    info: [237, 0.72, 0.5],
  }
  for (const [token, [h, ld, ll]] of Object.entries(status)) {
    const fill: Lch = [dark ? ld : ll, statusChroma, h]
    T[token] = fill
    T[`${token}-foreground`] = fill[0] > 0.68 ? n(0.16) : n(0.99, 0.3)
    T[`${token}-text`] = [dark ? Math.max(fill[0], 0.74) : Math.min(fill[0], 0.46), statusChroma, h]
  }

  // Charts: five hues stepped by the golden angle from the primary, same lightness and chroma.
  // With a palette, its other chromatic colours come first.
  const chartPalette = pal.filter(p => p !== primarySource && p.lch[1] >= 0.03)
  for (let i = 0; i < 5; i++) {
    const fromPalette = i === 0 ? undefined : chartPalette[i - 1]
    if (fromPalette) {
      T[`chart-${i + 1}`] = [dark ? 0.74 : 0.55, clamp(fromPalette.lch[1], 0.08, 0.2), fromPalette.lch[2]]
      continue
    }
    let h = (hue + i * 137.5) % 360
    if (i > 0 && inSlopBand(h) && !primarySource) h = (h + 50) % 360
    T[`chart-${i + 1}`] = [dark ? 0.74 : 0.55, clamp(chroma, pal.length ? 0.08 : 0.11, pal.length ? 0.2 : 0.16), h]
  }

  const name = (options.name ?? `${rules.id}-${seed}`).toLowerCase().replace(/[^a-z0-9-]+/g, '-').replace(/^[^a-z]+/, '') || 'generated'
  const fgRgb = () => rgbOf(T.foreground!)
  const primaryRgb = () => rgbOf(T.primary!)

  const build = (): ElfThemeDefinition => {
    const tokens: Record<string, string> = {}
    for (const token of colorTokens) tokens[token] = hexOf(T[token]!)
    const tint = rules.tintedGlass ? rgbTriplet(primaryRgb()) : '255 255 255'
    const shade = dark ? '0 0 0' : rgbTriplet(fgRgb())
    Object.assign(tokens, {
      'field-bg': dark ? 'rgb(255 255 255 / 0.04)' : 'transparent',
      'font-sans': sans.stack,
      'font-display': display.stack,
      'font-mono': mono.stack,
      'radius': radius,
      'radius-pill': pill,
      'corner': shape.corner,
      'rule': shape.rule,
      'focus-style': shape.focus,
      'glow': `${glow}%`,
      'glass': `${glass}%`,
      'glass-bg': 'color-mix(in oklab, var(--elf-card) var(--elf-glass), transparent)',
      'glass-border': dark ? `rgb(${tint} / ${rules.tintedGlass ? 0.32 : 0.12})` : 'rgb(255 255 255 / 0.7)',
      'glass-blur': `${blur}px`,
      'glass-highlight': dark
        ? `inset 0 1px 0 0 rgb(${tint} / 0.14), 0 10px 30px -12px rgb(0 0 0 / 0.6)`
        : `inset 0 1px 0 0 rgb(255 255 255 / 0.9), 0 10px 30px -12px rgb(${shade} / 0.25)`,
      'glass-sheen': dark
        ? `linear-gradient(135deg, rgb(${tint} / 0.05), rgb(${tint} / 0) 55%)`
        : 'linear-gradient(135deg, rgb(255 255 255 / 0.5), rgb(255 255 255 / 0) 55%)',
      'glass-muted-foreground': 'color-mix(in srgb, var(--elf-foreground) 50%, var(--elf-muted-foreground))',
      'overlay': dark ? 'rgb(0 0 0 / 0.72)' : `rgb(${shade} / 0.36)`,
    })
    return defineElfTheme(name, tokens as unknown as ElfThemeTokens, { scheme })
  }

  // Repair: nudge the lightness of failing tokens away from their background until every pair passes.
  const nudge = (token: string, from: RGB, by = 0.012): boolean => {
    const lch = T[token]
    if (!lch) return false
    const up = luminance(rgbOf(lch)) >= luminance(from)
    const L = clamp(lch[0] + (up ? by : -by))
    if (L === lch[0]) return false
    T[token] = [L, lch[1], lch[2]]
    return true
  }
  let theme = build()
  for (let round = 0; round < 400; round++) {
    const failing = checkElfTheme(theme).contrast.filter(row => !row.pass)
    if (!failing.length) break
    for (const row of failing) {
      if (row.kind === 'glass') {
        if (glass < 96) glass += 2
        else nudge(row.fg === 'muted-foreground' ? 'muted-foreground' : 'foreground', [0.5, 0.5, 0.5])
        continue
      }
      const bgRgb = rgbOf(T[row.bg]!)
      // Move the foreground first; once it is pinned at black or white, move the background the other way.
      if (!nudge(row.fg, bgRgb)) nudge(row.bg, rgbOf(T[row.fg]!))
    }
    theme = build()
  }

  const hoverDarker = T['primary-hover']![0] < T.primary![0]
  const notes = [
    `Direction: ${rules.label}. ${rules.summary}`,
    `Scheme: ${scheme}.`,
    `Type: ${display.family} for headings, ${sans.family} for text, ${mono.family} for code.`,
    `Shape: radius ${radius}, ${roundPills ? 'round pills' : 'pills follow the radius'}, glow ${glow}%, glass ${glass}% with ${blur}px blur.`,
    `Shape language: ${shape.corner} corners, ${shape.rule} rules, ${shape.focus} focus.`,
    `Primary: ${hueName(hue)}, hue ${Math.round(hue)}°, chroma ${chroma.toFixed(2)}; the only saturated colour, hover ${hoverDarker ? 'darker' : 'lighter'}.`,
    `Neutrals: ${nC < 0.004 ? 'untinted' : `${nC < 0.012 ? 'faintly tinted' : 'tinted'} ${hueName(nHue)} (chroma ${nC.toFixed(3)})`}.`,
  ]
  if (mode) notes.push(`Mode: ${mode.label}. ${mode.summary}`)
  if (pal.length) {
    notes.push(`Palette: ${pal.length} colour${pal.length === 1 ? '' : 's'}, primary from ${primarySource?.hex ?? 'a direction hue (no chromatic colour)'}.`)
    if (primarySource && inSlopBand(hue)) notes.push('Primary is in the violet band most generated UIs use; consider another palette colour.')
  }
  return { theme, seed, direction: { id: rules.id, label: rules.label, summary: rules.summary }, fonts: { sans, display, mono }, notes, ...(pal.length ? { palette } : {}) }
}

/** A Google Fonts stylesheet URL for the fonts of a generated theme, for previews. Ship the fonts yourself in production. */
export function elfGoogleFontsUrl(fonts: ElfFontChoice[]): string {
  const unique = [...new Map(fonts.map(f => [f.family, f])).values()]
  const families = unique.map(f => `family=${f.family.replace(/ /g, '+')}:wght@${f.weights}`).join('&')
  return `https://fonts.googleapis.com/css2?${families}&display=swap`
}
