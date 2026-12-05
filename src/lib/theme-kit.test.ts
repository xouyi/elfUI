import { readdirSync, readFileSync } from 'node:fs'
import { join } from 'node:path'
import { describe, expect, it } from 'vitest'
import { checkElfTheme, defineElfTheme, elfOptionalTokens, elfRequiredTokens, elfThemeToCss, parseElfThemeCss } from './theme-kit'
import { elfThemes } from './themes'

const dir = join(import.meta.dirname, '..', 'themes')
const shipped = readdirSync(dir).filter(f => f.endsWith('.css')).sort().map((file) => {
  const css = readFileSync(join(dir, file), 'utf8')
  return { name: file.replace('.css', ''), css, theme: parseElfThemeCss(css, file.replace('.css', '')) }
})

describe('shipped themes', () => {
  it('covers every theme name', () => {
    expect(shipped.map(t => t.name).sort()).toEqual([...elfThemes].sort())
  })

  it.each(shipped)('$name defines exactly the required tokens, plus optional ones only', ({ theme }) => {
    const names = Object.keys(theme.tokens)
    expect(elfRequiredTokens.filter(token => !names.includes(token))).toEqual([])
    expect(names.filter(token => !(elfRequiredTokens as readonly string[]).includes(token) && !(elfOptionalTokens as readonly string[]).includes(token))).toEqual([])
  })

  it.each(shipped)('$name passes checkElfTheme', ({ theme }) => {
    const report = checkElfTheme(theme)
    expect(report.missing).toEqual([])
    expect(report.invalid).toEqual([])
    expect(report.contrast.filter(row => !row.pass)).toEqual([])
    expect(report.ok).toBe(true)
  })

  it.each(shipped)('$name survives a CSS round trip', ({ name, theme }) => {
    const again = parseElfThemeCss(elfThemeToCss(theme))
    expect(again.name).toBe(name)
    expect(again.scheme).toBe(theme.scheme)
    expect(again.tokens).toEqual(theme.tokens)
  })
})

describe('defineElfTheme', () => {
  const nova = shipped.find(t => t.name === 'nova')!.theme
  const seaelf = shipped.find(t => t.name === 'seaelf')!.theme

  it('emits CSS shaped like the shipped files', () => {
    const css = elfThemeToCss(defineElfTheme('mine', nova.tokens, { scheme: 'dark' }))
    expect(css.startsWith('[data-theme=\'mine\'] {\n  color-scheme: dark;\n  --elf-background: #050505;')).toBe(true)
    expect(css.trimEnd().endsWith('}')).toBe(true)
  })

  it('keeps the canonical token order whatever the input order', () => {
    const shuffled = Object.fromEntries(Object.entries(nova.tokens).reverse()) as typeof nova.tokens
    expect(Object.keys(defineElfTheme('mine', shuffled, { scheme: 'dark' }).tokens)).toEqual(Object.keys(nova.tokens))
  })

  it('extends another theme and overrides single tokens', () => {
    const child = defineElfTheme('gold-sea', { primary: '#0a4a8a' }, { scheme: 'light', extends: seaelf })
    expect(child.tokens.primary).toBe('#0a4a8a')
    expect(child.tokens.background).toBe(seaelf.tokens.background)
    expect(child.scheme).toBe('light')
  })

  it('rejects names that are not safe in a selector', () => {
    expect(() => defineElfTheme('Bad Name', nova.tokens, { scheme: 'dark' })).toThrow(/Invalid theme name/)
    expect(() => defineElfTheme('x\']{', nova.tokens, { scheme: 'dark' })).toThrow()
  })
})

describe('checkElfTheme', () => {
  const nova = shipped.find(t => t.name === 'nova')!.theme

  it('flags a missing required token', () => {
    const { info, ...rest } = nova.tokens
    const report = checkElfTheme({ name: 'mine', tokens: rest as typeof nova.tokens })
    expect(report.missing).toEqual(['info'])
    expect(report.ok).toBe(false)
  })

  it('flags a failing contrast pair with its ratio and minimum', () => {
    const report = checkElfTheme(defineElfTheme('mine', { 'muted-foreground': '#222222' }, { scheme: 'dark', extends: nova }))
    const failing = report.contrast.filter(row => !row.pass)
    expect(failing.some(row => row.fg === 'muted-foreground' && row.bg === 'background' && row.min === 4.5 && row.ratio < 4.5)).toBe(true)
    expect(report.ok).toBe(false)
  })

  it('reports an unreadable colour instead of throwing', () => {
    const report = checkElfTheme(defineElfTheme('mine', { primary: 'hotpink' }, { scheme: 'dark', extends: nova }))
    expect(report.invalid.map(i => i.token)).toEqual(['primary'])
    expect(report.ok).toBe(false)
  })

  it('reports a malformed glass token and keeps the other pairs', () => {
    const report = checkElfTheme(defineElfTheme('mine', { 'glass-bg': 'rgba(0,0,0,.5)' }, { scheme: 'dark', extends: nova }))
    expect(report.invalid.map(i => i.token)).toEqual(['glass-bg'])
    expect(report.contrast.some(row => row.kind === 'text')).toBe(true)
    expect(report.ok).toBe(false)
  })

  it('includes the glass and info pairs the CI gate uses', () => {
    const report = checkElfTheme(nova)
    expect(report.contrast.some(row => row.kind === 'glass')).toBe(true)
    expect(report.contrast.some(row => row.fg === 'info-text' && row.bg === 'card')).toBe(true)
  })
})
