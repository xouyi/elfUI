/**
 * Theme toolkit: define a custom theme, turn it into CSS and check it against the same rules as the shipped themes.
 *
 * ```ts
 * const ocean = defineElfTheme('ocean', { ...tokens }, { scheme: 'dark' })
 * const css = elfThemeToCss(ocean) // [data-theme='ocean'] { --elf-background: ...; }
 * const report = checkElfTheme(ocean) // { missing, invalid, contrast, ok }
 * ```
 *
 * Not to be confused with `createElfTheme()`, the Vue plugin of `useElfTheme()`.
 */
import type { ContrastRow } from './color'
import { contrastRows, NON_COLOR_TOKENS, parseColor, parseThemeCss, ratio, resolveThemeTokens, toHex } from './color'

/** Tokens every theme must define, in the order the shipped theme files use. */
export const elfRequiredTokens = [
  'background', 'foreground', 'card', 'card-foreground', 'popover', 'popover-foreground',
  'primary', 'primary-foreground', 'primary-hover', 'secondary', 'secondary-foreground',
  'muted', 'muted-foreground', 'accent', 'accent-foreground',
  'destructive', 'destructive-foreground', 'destructive-text',
  'success', 'success-foreground', 'success-text',
  'warning', 'warning-foreground', 'warning-text',
  'info', 'info-foreground', 'info-text',
  'border', 'input', 'field', 'ring',
  'chart-1', 'chart-2', 'chart-3', 'chart-4', 'chart-5',
  'radius', 'radius-pill', 'glow',
  'glass', 'glass-bg', 'glass-border', 'glass-blur', 'glass-highlight', 'glass-sheen', 'glass-muted-foreground',
  'overlay',
] as const

/** Tokens a theme may leave out: components fall back to `--elf-input` (outline) and `transparent` (field-bg); the three font stacks fall back to the system fonts, `panel` to the card colours, and the shape tokens to `round`, `solid`, `ring` and 1.7. */
export const elfOptionalTokens = ['outline', 'field-bg', 'font-sans', 'font-display', 'font-mono', 'panel', 'panel-foreground', 'corner', 'rule', 'focus-style', 'leading-body'] as const

export type ElfRequiredTokenName = (typeof elfRequiredTokens)[number]
export type ElfOptionalTokenName = (typeof elfOptionalTokens)[number]
export type ElfTokenName = ElfRequiredTokenName | ElfOptionalTokenName

/**
 * Every token of a theme, without the `--elf-` prefix. Values are CSS strings: `#rrggbb`, `oklch(L C h)` or `rgb(r g b)` for
 * colours (the checker parses these), lengths for `radius`, `radius-pill` and `glass-blur`, a percentage for `glow` and `glass`.
 * `glass-bg` must be `color-mix(in oklab, var(--elf-card) var(--elf-glass), transparent)` (any colour token instead of `card`),
 * `glass-muted-foreground` `color-mix(in srgb, var(--elf-foreground) 50%, var(--elf-muted-foreground))`, and `glass-sheen` should
 * start with an `rgb(r g b / a)` stop: the contrast check reads these shapes.
 */
export type ElfThemeTokens = { [K in ElfRequiredTokenName]: string } & { [K in ElfOptionalTokenName]?: string }

/** The result of `defineElfTheme()`. Plain data: safe to serialise. */
export interface ElfThemeDefinition {
  /** Value of `data-theme`. Lowercase letters, digits and dashes. */
  name: string
  /** Sets `color-scheme` (native controls, scrollbars). */
  scheme: 'light' | 'dark'
  /** Every token, in canonical order. */
  tokens: ElfThemeTokens
}

export interface DefineElfThemeOptions {
  scheme: 'light' | 'dark'
  /** Start from another theme and override only some tokens. */
  extends?: ElfThemeDefinition
}

const tokenOrder: readonly string[] = elfRequiredTokens.flatMap(name => (name === 'input' ? [name, 'outline'] : name === 'field' ? [name, 'field-bg'] : name === 'radius' ? ['font-sans', 'font-display', 'font-mono', name] : name === 'card-foreground' ? [name, 'panel', 'panel-foreground'] : name === 'radius-pill' ? [name, 'corner', 'rule', 'focus-style', 'leading-body'] : [name]))

function canonicalOrder(tokens: Record<string, string>): Record<string, string> {
  const rank = (name: string) => {
    const i = tokenOrder.indexOf(name)
    return i === -1 ? Number.MAX_SAFE_INTEGER : i
  }
  const out: Record<string, string> = {}
  for (const name of Object.keys(tokens).sort((a, b) => rank(a) - rank(b))) out[name] = tokens[name]!
  return out
}

/**
 * Defines a theme. With `extends`, `tokens` may list only the tokens to change; without it, every required token must be
 * present (a missing one is reported by `checkElfTheme`, not thrown, so a work in progress stays editable).
 */
export function defineElfTheme(name: string, tokens: ElfThemeTokens, options: DefineElfThemeOptions): ElfThemeDefinition
export function defineElfTheme(name: string, tokens: Partial<ElfThemeTokens>, options: DefineElfThemeOptions & { extends: ElfThemeDefinition }): ElfThemeDefinition
export function defineElfTheme(name: string, tokens: Partial<ElfThemeTokens>, options: DefineElfThemeOptions): ElfThemeDefinition {
  if (!/^[a-z][a-z0-9-]*$/.test(name)) throw new Error(`Invalid theme name "${name}": use lowercase letters, digits and dashes, starting with a letter.`)
  const merged = canonicalOrder({ ...options.extends?.tokens, ...tokens } as Record<string, string>)
  return { name, scheme: options.scheme, tokens: merged as unknown as ElfThemeTokens }
}

/**
 * The CSS of a theme, shaped like the files in `@xouyi/elfui/themes/*.css`: one `[data-theme='name']` rule with
 * `color-scheme` and every `--elf-*` custom property.
 */
export function elfThemeToCss(theme: ElfThemeDefinition): string {
  const lines = [`[data-theme='${theme.name}'] {`, `  color-scheme: ${theme.scheme};`]
  for (const [token, value] of Object.entries(theme.tokens)) {
    if (value !== undefined) lines.push(`  --elf-${token}: ${value};`)
  }
  lines.push('}')
  return `${lines.join('\n')}\n`
}

/** Parses the CSS of one theme (the output of `elfThemeToCss`, or a shipped theme file) back into a definition. */
export function parseElfThemeCss(css: string, name?: string): ElfThemeDefinition {
  const found = css.match(/\[data-theme=['"]?([a-z][a-z0-9-]*)['"]?\]/)?.[1]
  const scheme = css.match(/color-scheme:\s*(light|dark)/)?.[1] === 'light' ? 'light' : 'dark'
  return defineElfTheme(name ?? found ?? 'custom', parseThemeCss(css) as unknown as ElfThemeTokens, { scheme })
}

/** Converts a supported colour (`#rrggbb`, `#rgb`, `oklch(L C h)`, `rgb(r g b)`) to `#rrggbb`, or `undefined` when it cannot be read. Handy for `<input type="color">`. */
export function colorToHex(value: string): string | undefined {
  try {
    return toHex(parseColor(value))
  }
  catch {
    return undefined
  }
}

/** WCAG contrast ratio between two supported colours, or `undefined` when either cannot be read. */
export function elfContrastRatio(a: string, b: string): number | undefined {
  try {
    return ratio(parseColor(a), parseColor(b))
  }
  catch {
    return undefined
  }
}

export type ElfContrastResult = ContrastRow

export interface ElfThemeReport {
  /** Required tokens the theme does not define. */
  missing: string[]
  /** Tokens whose value could not be read (for example a colour in an unsupported notation, or a malformed glass token). */
  invalid: Array<{ token: string, reason: string }>
  /** Every contrast pair that could be evaluated: text (4.5:1), UI (3:1) and glass (4.5:1 over black and white). */
  contrast: ElfContrastResult[]
  /** `true` when nothing is missing or invalid and every pair passes. */
  ok: boolean
}

/**
 * Checks a theme with the rules `bun run contrast` applies to the shipped themes: required tokens present, colours readable,
 * every text, UI and glass pair above its WCAG 2.2 AA minimum. Pairs that involve a missing or unreadable token are left out
 * of `contrast` and the token is listed in `missing` or `invalid` instead.
 */
export function checkElfTheme(theme: Pick<ElfThemeDefinition, 'name' | 'tokens'>): ElfThemeReport {
  const raw: Record<string, string> = {}
  for (const [token, value] of Object.entries(theme.tokens)) {
    if (typeof value === 'string' && value.trim()) raw[token] = value.trim()
  }
  const missing = elfRequiredTokens.filter(token => !(token in raw))
  const invalid: ElfThemeReport['invalid'] = []
  const valid: Record<string, string> = {}
  for (const [token, value] of Object.entries(raw)) {
    if (NON_COLOR_TOKENS.has(token)) { valid[token] = value; continue }
    try {
      parseColor(value)
      valid[token] = value
    }
    catch {
      invalid.push({ token, reason: `Unsupported colour "${value}". Use #rrggbb, oklch(L C h) or rgb(r g b).` })
    }
  }
  let contrast: ElfContrastResult[] = []
  try {
    contrast = contrastRows(resolveThemeTokens(theme.name, valid))
  }
  catch (error) {
    // Only the glass rules throw: report the offending glass token and keep the pairs that do not depend on it.
    const reason = error instanceof Error ? error.message.replace(/^[^:]+: /, '') : 'Malformed glass token.'
    invalid.push({ token: /muted-foreground/.test(reason) ? 'glass-muted-foreground' : 'glass-bg', reason })
    const { 'glass-bg': _a, 'glass-muted-foreground': _b, ...withoutGlass } = valid
    contrast = contrastRows(resolveThemeTokens(theme.name, withoutGlass))
  }
  return { missing, invalid, contrast, ok: !missing.length && !invalid.length && contrast.every(row => row.pass) }
}
