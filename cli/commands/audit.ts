import { readdirSync, readFileSync, statSync } from 'node:fs'
import { join, resolve } from 'node:path'
import type { ParsedArgs } from '../lib/args'
import { rel } from '../lib/fsx'
import type { Ctx } from '../lib/fsx'
import { c, CliError, log } from '../lib/log'
import { lineAt, parseSfc } from '../lib/sfc'
import type { Attr, Sfc, Tag } from '../lib/sfc'

export type Severity = 'error' | 'warn'

export interface Finding {
  file: string
  line: number
  rule: string
  severity: Severity
  message: string
}

/** What a rule reports: where it is in the file. `tag` lets a disable comment above a multi-line tag cover its attributes. */
interface Hit {
  offset: number
  tag?: number
  message: string
}

interface Rule {
  id: string
  severity: Severity
  check: (sfc: Sfc) => Hit[]
}

/** The guide allows glow on one element per screen. */
const GLOW_LIMIT = 1

/** Reka portals these to <body>, so they are not visually inside the glass they are written in. */
const PORTALLED = /(?:Dialog|Sheet|Popover|DropdownMenu|ContextMenu|Menubar|Select|Combobox|Autocomplete|HoverCard|Tooltip)(?:Sub)?Content$|CommandDialog$/

/** A boolean prop or attribute that is on: `glass`, `:glass="true"`, `:glass="isGlass"`, but not `:glass="false"`. */
const isOn = (tag: Tag, name: string) => tag.attrs.some(a => (a.name === name || a.name === `:${name}`) && a.value !== 'false')

const hasAttr = (tag: Tag, name: string) => tag.attrs.some(a => a.name === name || a.name === `:${name}` || a.name === `v-bind:${name}`)

/** `class`, `:class` and component class props such as `content-class`. */
const isClassAttr = (a: Attr) => /^(?::|v-bind:)?(?:[\w-]*-c|c|[a-z]+C)lass$/.test(a.name)
const isStyleAttr = (a: Attr) => /^(?::|v-bind:)?style$/.test(a.name)

const classText = (tag: Tag) => tag.attrs.filter(isClassAttr).map(a => a.value).join(' ')

const isGlass = (tag: Tag) => isOn(tag, 'glass') || hasAttr(tag, 'data-glass') || /\bglassClasses\b|\belf-glass\b|--elf-glass-bg/.test(classText(tag))

const isGlow = (tag: Tag) => isOn(tag, 'glow') || hasAttr(tag, 'data-glow') || /--elf-glow-(?:rest|lift)/.test(classText(tag))

function glassOnGlass({ tags }: Sfc): Hit[] {
  return tags.filter((tag) => {
    if (!isGlass(tag)) return false
    const chain = [...tag.ancestors, tag]
    const layer = chain.findLastIndex(t => PORTALLED.test(t.name))
    return chain.slice(Math.max(layer, 0), -1).some(isGlass)
  }).map(tag => ({ offset: tag.offset, message: 'Glass inside glass: keep one translucent layer at a time.' }))
}

function glowCount({ tags }: Sfc): Hit[] {
  const glowing = tags.filter(isGlow)
  return glowing.slice(GLOW_LIMIT).map(tag => ({
    offset: tag.offset,
    message: `${glowing.length} glowing elements in one file: glow belongs on the single action the screen exists for.`,
  }))
}

function gradientTextLoop({ tags }: Sfc): Hit[] {
  return tags.filter(tag => tag.name === 'ElfGradientText' && tag.attrs.some(a =>
    (a.name === 'animate' && a.value !== 'once' && a.value !== 'false') || (a.name === ':animate' && a.value === 'true'),
  )).map(tag => ({ offset: tag.offset, message: 'Gradient Text loops forever: remove `animate` or use animate="once".' }))
}

const PALETTE = 'slate|gray|zinc|neutral|stone|red|orange|amber|yellow|lime|green|emerald|teal|cyan|sky|blue|indigo|violet|purple|fuchsia|pink|rose'
const UTILITY = 'bg|text|border(?:-[trblxyse])?|ring(?:-offset)?|outline|fill|stroke|from|via|to|shadow|decoration|accent|caret|divide|placeholder'
const PALETTE_UTILITY = `(?<![\\w-])(?:${UTILITY})-(?:(?:${PALETTE})-(?:50|[1-9]00|950)|white|black)(?![\\w-])`
/** A colour literal. `oklch(from var(--elf-primary) ...)` and `rgb(var(--x))` are token usage, so a number must follow the parenthesis. */
const LITERAL = `(?<!url\\()#(?:[0-9a-f]{8}|[0-9a-f]{6}|[0-9a-f]{3,4})(?![\\w-])|(?<![\\w-])(?:rgba?|hsla?|hwb|oklab|oklch|lab|lch)\\([\\s_]*[\\d.]`

const COLOR_IN_MARKUP = new RegExp(`${PALETTE_UTILITY}|${LITERAL}`, 'gi')
/** In script strings only class-like colours count: chart data and the like may hold raw values. */
const COLOR_IN_SCRIPT = new RegExp(`${PALETTE_UTILITY}|(?<![\\w-])(?:${UTILITY})-\\[(?:#|rgba?\\(|hsla?\\(|oklch\\()`, 'gi')

interface Segment { text: string, offset: number, tag?: number }

const attrSegments = (sfc: Sfc, pick: (a: Attr) => boolean): Segment[] =>
  sfc.tags.flatMap(tag => tag.attrs.filter(pick).map(a => ({ text: a.value, offset: a.offset + a.name.length, tag: tag.offset })))

const STRING = /'(?:[^'\\\n]|\\.)*'|"(?:[^"\\\n]|\\.)*"|`(?:[^`\\]|\\.)*`/g
const JS_COMMENT = /\/\*[\s\S]*?\*\/|(?<![:'"`\\])\/\/.*/g

/** Script blocks with comments blanked out. */
const code = (sfc: Sfc): Segment[] => sfc.scripts.map(b => ({ offset: b.offset, text: b.text.replace(JS_COMMENT, m => m.replaceAll(/[^\n]/g, ' ')) }))

const scriptStrings = (sfc: Sfc): Segment[] => code(sfc).flatMap(b => [...b.text.matchAll(STRING)].map(m => ({ text: m[0], offset: b.offset + m.index })))

const styleBlocks = (sfc: Sfc): Segment[] => sfc.styles.map(b => ({ offset: b.offset, text: b.text.replaceAll(/\/\*[\s\S]*?\*\//g, m => m.replaceAll(/[^\n]/g, ' ')) }))

/** Declaration values only, so an id selector such as `#add` is not read as a colour. */
const styleValues = (sfc: Sfc): Segment[] => styleBlocks(sfc).flatMap(b =>
  [...b.text.matchAll(/[\w-]+\s*:[^;{}]*(?=[;}]|$)|@apply[^;}]*/g)].map(m => ({ text: m[0], offset: b.offset + m.index })),
)

const matches = (segments: Segment[], pattern: RegExp, message: (found: string) => string): Hit[] =>
  segments.flatMap(s => [...s.text.matchAll(pattern)].map(m => ({ offset: s.offset + m.index, tag: s.tag, message: message(m[0]) })))

function hardCodedColor(sfc: Sfc): Hit[] {
  const message = (found: string) => `Hard-coded colour "${found.trim()}": use a token utility or var(--elf-*).`
  return [
    ...matches([...attrSegments(sfc, a => isClassAttr(a) || isStyleAttr(a)), ...styleValues(sfc)], COLOR_IN_MARKUP, message),
    ...matches(scriptStrings(sfc), COLOR_IN_SCRIPT, message),
  ]
}

function darkVariant(sfc: Sfc): Hit[] {
  return matches(
    [...attrSegments(sfc, isClassAttr), ...scriptStrings(sfc), ...styleValues(sfc)],
    /(?<![\w-])dark:(?=[-a-z[!@*])/g,
    () => '`dark:` variant: the theme decides light or dark.',
  )
}

function emojiInTemplate({ template }: Sfc): Hit[] {
  return matches([{ text: template, offset: 0 }], /\p{Emoji_Presentation}+|\p{Extended_Pictographic}\uFE0F/gu, found => `Emoji ${found} in UI text: no emoji in headings, bullets or buttons.`)
}

function statTrendWithoutHint({ tags }: Sfc): Hit[] {
  return tags.filter(tag =>
    tag.name === 'ElfStatCard'
    && hasAttr(tag, 'trend')
    && !hasAttr(tag, 'hint')
    && !tag.children.some(child => child.attrs.some(a => a.name === '#hint' || a.name === 'v-slot:hint')),
  ).map(tag => ({ offset: tag.offset, message: 'Stat Card `trend` without `hint`: name the comparison period ("vs last week").' }))
}

/** The guide's stock vocabulary: sparkles, stars, lightning bolts, robots and magic wands (plus brains and rockets). A single `Star` is left alone: it means favourite or rating. */
const STOCK_ICON = /^(?:Lucide)?(?:Sparkles?|Stars|Wand(?:2|Sparkles)?|Bot(?:MessageSquare|Off)?|Brain(?:Circuit|Cog)?|Zap|Rocket)(?:Icon)?$/

function stockAiIcon(sfc: Sfc): Hit[] {
  const message = (name: string) => `Stock "AI" icon ${name}: pick an icon that names the thing beside it, or none.`
  const imported = code(sfc).flatMap(b => [...b.text.matchAll(/import\s*\{([^}]*)\}\s*from\s*['"](?:@lucide\/vue|lucide-vue-next)['"]/g)].flatMap(m =>
    m[1]!.split(',').map(part => part.trim().split(/\s+as\s+/)[0]!).filter(name => STOCK_ICON.test(name)).map(name => ({ offset: b.offset + m.index + m[0].search(new RegExp(`\\b${name}\\b`)), message: message(name) })),
  ))
  const named = matches([{ text: sfc.template, offset: 0 }, ...code(sfc)], /(?<=['"](?:i-)?lucide[:-])(?:sparkles?|stars|wand(?:-2|-sparkles)?|bot|brain(?:-circuit|-cog)?|zap|rocket)(?=['"])/g, message)
  return [...imported, ...named]
}

function fakePersonPlaceholder(sfc: Sfc): Hit[] {
  return matches(
    [{ text: sfc.template, offset: 0 }, ...scriptStrings(sfc)],
    /\b(?:john|jane)[ ._-]?(?:doe|smith)\b|\bacme\b/gi,
    found => `Placeholder "${found}": describe the format or use real data, never fake people or companies.`,
  )
}

export const RULES: Rule[] = [
  { id: 'glass-on-glass', severity: 'error', check: glassOnGlass },
  { id: 'glow-count', severity: 'warn', check: glowCount },
  { id: 'gradient-text-loop', severity: 'error', check: gradientTextLoop },
  { id: 'hard-coded-color', severity: 'error', check: hardCodedColor },
  { id: 'dark-variant', severity: 'error', check: darkVariant },
  { id: 'emoji-in-template', severity: 'warn', check: emojiInTemplate },
  { id: 'stat-trend-without-hint', severity: 'warn', check: statTrendWithoutHint },
  { id: 'stock-ai-icon', severity: 'warn', check: stockAiIcon },
  { id: 'fake-person-placeholder', severity: 'warn', check: fakePersonPlaceholder },
]

const DISABLE = /(?:<!--|\/\/|\/\*)\s*elfui-audit-disable-next-line\s+([\w-]+)/

export function auditSource(source: string, file: string): Finding[] {
  const sfc = parseSfc(source)
  const lines = source.split('\n')
  const disabled = (rule: string, line: number) => DISABLE.exec(lines[line - 2] ?? '')?.[1] === rule
  return RULES.flatMap(({ id, severity, check }) => check(sfc).flatMap((hit) => {
    const line = lineAt(source, hit.offset)
    if (disabled(id, line) || (hit.tag !== undefined && disabled(id, lineAt(source, hit.tag)))) return []
    return [{ file, line, rule: id, severity, message: hit.message }]
  })).sort((a, b) => a.line - b.line)
}

const SKIPPED = new Set(['node_modules', 'dist'])

function vueFiles(dir: string): string[] {
  return readdirSync(dir, { withFileTypes: true }).flatMap((entry) => {
    if (entry.isDirectory()) return SKIPPED.has(entry.name) || entry.name.startsWith('.') ? [] : vueFiles(join(dir, entry.name))
    return entry.name.endsWith('.vue') ? [join(dir, entry.name)] : []
  })
}

function collect(path: string): string[] {
  const stat = statSync(path, { throwIfNoEntry: false })
  if (!stat) throw new CliError(`No such file or directory: ${path}`)
  if (stat.isDirectory()) return vueFiles(path)
  if (!path.endsWith('.vue')) throw new CliError(`Not a .vue file: ${path}`)
  return [path]
}

const plural = (n: number, word: string) => `${n} ${word}${n === 1 ? '' : 's'}`

export function audit(args: ParsedArgs, ctx: Ctx): number {
  const paths = args.positionals.length ? args.positionals : ['.']
  const files = [...new Set(paths.flatMap(p => collect(resolve(ctx.cwd, p))))].sort()
  const findings = files.flatMap(file => auditSource(readFileSync(file, 'utf8'), rel(ctx, file)))
  const errors = findings.filter(f => f.severity === 'error').length
  const warnings = findings.length - errors
  const failed = errors > 0 || (args.flags.strict === true && warnings > 0)

  if (args.flags.json) {
    log.info(JSON.stringify(findings, null, 2))
    return failed ? 1 : 0
  }
  let current = ''
  for (const f of findings) {
    if (f.file !== current) log.info(`${current ? '\n' : ''}${c.bold(f.file)}`)
    current = f.file
    const severity = f.severity === 'error' ? c.red('error') : c.yellow('warn ')
    log.info(`  ${c.dim(String(f.line).padStart(4))}  ${severity}  ${f.rule}  ${f.message}`)
  }
  if (findings.length) log.info('')
  log.info(`${plural(files.length, 'file')}, ${plural(errors, 'error')}, ${plural(warnings, 'warning')}: ${failed ? c.red('FAIL') : c.green('PASS')}`)
  return failed ? 1 : 0
}
