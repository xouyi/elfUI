/**
 * Palettes from the sites designers actually use. Paste a Coolors or Color Hunt link, a Lospec palette link, or any text with
 * colours in it (hex, `rgb()`, `oklch()`, CSS variables, JSON), and get a clean list of hex colours to feed into
 * `generateElfTheme({ palette })`. Parsing is synchronous and never touches the network; Lospec palettes need `fetchElfPalette()`.
 */
import type { RGB } from './color'
import { parseColor, toHex } from './color'
import { wadaCombinations } from './palettes-wada'

export interface ElfPalette {
  /** Display name, e.g. 'Coolors palette', 'Endesga 32', 'Wada 112'. */
  name: string
  /** '#rrggbb', lowercase, deduplicated, in source order. 2..32 colours. */
  colors: string[]
  /** Where it came from: 'coolors' | 'colorhunt' | 'lospec' | 'wada' | 'text'. */
  source: 'coolors' | 'colorhunt' | 'lospec' | 'wada' | 'text'
  /** Credit line to show, e.g. 'Sanzo Wada, A Dictionary of Color Combinations (dataset by Matt DesLauriers, MIT)'. Optional. */
  credit?: string
  /** Canonical URL of the palette when known. */
  url?: string
}

const MAX_COLORS = 32

/** sRGB (0..1) to OKLCH `[L, C, h]` with `h` in degrees. */
export function rgbToOklch([r, g, b]: RGB): [number, number, number] {
  const lin = (c: number) => (c <= 0.04045 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4)
  const [lr, lg, lb] = [lin(r), lin(g), lin(b)] as const
  const l = Math.cbrt(0.4122214708 * lr + 0.5363325363 * lg + 0.0514459929 * lb)
  const m = Math.cbrt(0.2119034982 * lr + 0.6806995451 * lg + 0.1073969566 * lb)
  const s = Math.cbrt(0.0883024619 * lr + 0.2817188376 * lg + 0.6299787005 * lb)
  const L = 0.2104542553 * l + 0.793617785 * m - 0.0040720468 * s
  const a = 1.9779984951 * l - 2.428592205 * m + 0.4505937099 * s
  const bb = 0.0259040371 * l + 0.7827717662 * m - 0.808675766 * s
  const C = Math.hypot(a, bb)
  const h = ((Math.atan2(bb, a) * 180) / Math.PI + 360) % 360
  return [L, C, h]
}

/** A colour string to OKLCH, or undefined when it cannot be parsed. */
export function colorToOklch(value: string): [number, number, number] | undefined {
  try {
    return rgbToOklch(parseColor(value))
  }
  catch {
    return undefined
  }
}

/** Any supported colour string to `#rrggbb`, or undefined. */
export function normalizeColor(value: string): string | undefined {
  try {
    return toHex(parseColor(value.trim()))
  }
  catch {
    return undefined
  }
}

function unique(list: Array<string | undefined>): string[] {
  const out: string[] = []
  for (const c of list) {
    if (c && !out.includes(c)) out.push(c)
  }
  return out.slice(0, MAX_COLORS)
}

function make(source: ElfPalette['source'], name: string, colors: Array<string | undefined>, extra: Partial<ElfPalette> = {}): ElfPalette | undefined {
  const list = unique(colors)
  return list.length >= 2 ? { name, colors: list, source, ...extra } : undefined
}

const hex6 = '[0-9a-f]{6}'

function splitHexRun(run: string): string[] {
  return run.match(/.{6}/g)?.map(h => `#${h.toLowerCase()}`) ?? []
}

function fromUrl(input: string): ElfPalette | undefined {
  const match = input.match(/^(?:https?:\/\/)?(?:www\.)?(coolors\.co|colorhunt\.co)(\/[^?#\s]*)?(?:[?#]\S*)?$/i)
  if (!match) return undefined
  const host = match[1]!.toLowerCase()
  const path = (match[2] ?? '').replace(/\/+$/, '')
  if (host === 'coolors.co') {
    const dashed = path.split('/').find(part => new RegExp(`^${hex6}(?:-${hex6})+$`, 'i').test(part))
    if (!dashed) return undefined
    return make('coolors', 'Coolors palette', dashed.split('-').map(h => `#${h.toLowerCase()}`), { url: `https://coolors.co/${dashed.toLowerCase()}`, credit: 'Coolors' })
  }
  const run = path.split('/').find(part => new RegExp(`^(?:${hex6}){2,}$`, 'i').test(part))
  if (!run) return undefined
  return make('colorhunt', 'Color Hunt palette', splitHexRun(run), { url: `https://colorhunt.co/palette/${run.toLowerCase()}`, credit: 'Color Hunt' })
}

const tokenPattern = new RegExp([
  '#[0-9a-f]{8}(?![0-9a-z])',
  '#[0-9a-f]{6}(?![0-9a-z])',
  '#[0-9a-f]{3}(?![0-9a-z])',
  'rgba?\\([^)]*\\)',
  'oklch\\([^)]*\\)',
  `["'\`]${hex6}["'\`]`,
].join('|'), 'gi')

function tokenToHex(token: string): string | undefined {
  const t = token.toLowerCase()
  if (t.startsWith('#')) return normalizeColor(t.length === 9 ? t.slice(0, 7) : t)
  if (t.startsWith('rgb')) {
    const n = t.slice(t.indexOf('(') + 1).match(/-?\d*\.?\d+/g)
    return n && n.length >= 3 ? normalizeColor(`rgb(${n[0]} ${n[1]} ${n[2]})`) : undefined
  }
  if (t.startsWith('oklch')) {
    const body = t.slice(t.indexOf('(') + 1, -1).split('/')[0]!
    const n = body.match(/\d*\.?\d+%?/g)
    return n && n.length >= 3 ? normalizeColor(`oklch(${n[0]} ${n[1]} ${n[2]})`) : undefined
  }
  return normalizeColor(`#${t.slice(1, -1)}`)
}

/** Synchronous: parses a pasted URL or text. Returns undefined when fewer than 2 colours are found. */
export function parseElfPalette(input: string): ElfPalette | undefined {
  const text = input.trim()
  if (!text || lospecPaletteJsonUrl(text)) return undefined
  const fromSite = fromUrl(text)
  if (fromSite) return fromSite
  // Only hex tokens, such as `264653 2a9d8f` or `264653-2a9d8f`: no ambiguity with words.
  // Every token needs a digit, so the words `decade` or `facade` stay words.
  const bare = text.match(new RegExp(hex6, 'gi')) ?? []
  if (new RegExp(`^(?:${hex6}[\\s,;|-]*)+$`, 'i').test(text) && bare.length >= 2 && bare.every(t => /\d/.test(t))) {
    return make('text', 'Pasted palette', splitHexRun(text.replace(/[^0-9a-f]/gi, '')))
  }
  return make('text', 'Pasted palette', [...text.matchAll(tokenPattern)].map(m => tokenToHex(m[0])))
}

const lospecPattern = /^(?:https?:\/\/)?(?:www\.)?lospec\.com\/palette-list\/([a-z0-9][\w-]*)(?:\.json)?\/?(?:[?#]\S*)?$/i

/** For a Lospec palette URL (https://lospec.com/palette-list/<slug>) returns the JSON URL to fetch (https://lospec.com/palette-list/<slug>.json), else undefined. */
export function lospecPaletteJsonUrl(input: string): string | undefined {
  const slug = input.trim().match(lospecPattern)?.[1]
  return slug ? `https://lospec.com/palette-list/${slug.toLowerCase()}.json` : undefined
}

/** Fetches a Lospec palette (CORS is allowed: `access-control-allow-origin: *`). Uses globalThis.fetch; throws an Error with a readable message on failure. */
export async function fetchElfPalette(input: string): Promise<ElfPalette> {
  const jsonUrl = lospecPaletteJsonUrl(input)
  if (!jsonUrl) {
    const parsed = parseElfPalette(input)
    if (!parsed) throw new Error('No colours found')
    return parsed
  }
  let res: Response
  try {
    res = await globalThis.fetch(jsonUrl)
  }
  catch {
    throw new Error('Could not reach Lospec. Check your connection or paste the colours instead.')
  }
  if (!res.ok) throw new Error(res.status === 404 ? 'Lospec palette not found' : `Lospec returned HTTP ${res.status}`)
  let data: { name?: unknown, author?: unknown, colors?: unknown }
  try {
    data = await res.json()
  }
  catch {
    throw new Error('Lospec returned an unreadable response')
  }
  const raw = Array.isArray(data.colors) ? data.colors.filter((c): c is string => typeof c === 'string') : []
  const name = typeof data.name === 'string' && data.name.trim() ? data.name.trim() : 'Lospec palette'
  const author = typeof data.author === 'string' && data.author.trim() ? data.author.trim() : undefined
  const palette = make('lospec', name, raw.map(c => normalizeColor(c.startsWith('#') ? c : `#${c}`)), {
    credit: `${name}${author ? ` by ${author}` : ''}, via Lospec`,
    url: jsonUrl.replace(/\.json$/, ''),
  })
  if (!palette) throw new Error('No colours found')
  return palette
}

/** The bundled classic palettes (Sanzo Wada). */
export const elfClassicPalettes: readonly ElfPalette[] = wadaCombinations.flatMap((line) => {
  const [id, colors] = line.split(' ') as [string, string]
  const palette = make('wada', `Wada ${id}`, colors.split('-').map(h => `#${h}`), {
    credit: 'Sanzo Wada, A Dictionary of Color Combinations (dataset by Matt DesLauriers, MIT)',
    url: 'https://github.com/mattdesl/dictionary-of-colour-combinations',
  })
  return palette ? [palette] : []
})
