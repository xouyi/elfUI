import { readdirSync, readFileSync, realpathSync, statSync, writeFileSync } from 'node:fs'
import { basename, dirname, join, resolve } from 'node:path'
import type { ParsedArgs } from '../lib/args'
import { componentResolver } from '../lib/components'
import { diffLines, formatDiff } from '../lib/diff'
import { rel } from '../lib/fsx'
import type { Ctx } from '../lib/fsx'
import { c, CliError, log } from '../lib/log'
import { lineAt, loadCompiler, parseSfc } from '../lib/sfc'
import type { Attr, Compiler, Sfc, Tag } from '../lib/sfc'

export type Severity = 'error' | 'warn'

export interface Finding {
  file: string
  line: number
  rule: string
  severity: Severity
  message: string
  /** `--fix` can repair it. Only ever true with the Vue parser. */
  fixable: boolean
  parser: Sfc['parser']
}

/** Replace `[start, end)` of the source with `text`. */
interface Edit { start: number, end: number, text: string }

/** What a local component puts around or inside its users. */
interface Inner {
  file: string
  /** Its own template has glass. */
  glass: boolean
  /** Slots that its template places inside glass. */
  glassSlots: Set<string>
}

/** The local component a tag stands for, if it is one. */
type Lookup = (tag: string) => Inner | undefined

/** What a rule reports: where it is in the file. `tag` lets a disable comment above a multi-line tag cover its attributes. */
interface Hit {
  offset: number
  tag?: number
  message: string
  fix?: Edit
}

interface Rule {
  id: string
  severity: Severity
  check: (sfc: Sfc, local: Lookup) => Hit[]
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

/** Glass that is certainly on: not behind a binding whose value is unknown. */
const isStaticGlass = (tag: Tag) =>
  tag.attrs.some(a => (a.name === 'glass' && (a.value === '' || a.value === 'true')) || (a.name === ':glass' && a.value === 'true') || a.name === 'data-glass')
  || /\bglassClasses\b|\belf-glass\b|--elf-glass-bg/.test(tag.attrs.filter(a => a.name === 'class').map(a => a.value).join(' '))

/** The ancestors that share a layer with the tag: what is above the last portalled element does not count. */
const layer = (tag: Tag) => tag.ancestors.slice(Math.max([...tag.ancestors, tag].findLastIndex(t => PORTALLED.test(t.name)), 0))

const slotName = (tag: Tag) => tag.attrs.map(a => /^(?:#|v-slot:)(.+)$/.exec(a.name)?.[1]).find(Boolean) ?? 'default'

function summarize(sfc: Sfc, file: string): Inner {
  const inGlass = (tag: Tag) => layer(tag).some(isStaticGlass)
  return {
    file,
    glass: sfc.tags.some(tag => isStaticGlass(tag) && !PORTALLED.test(tag.name) && !tag.ancestors.some(a => PORTALLED.test(a.name))),
    glassSlots: new Set(sfc.tags.filter(tag => tag.name === 'Slot' && inGlass(tag)).map(tag => tag.attrs.find(a => a.name === 'name')?.value ?? 'default')),
  }
}

/** The attribute together with the white space before it. */
function removeAttr(tag: Tag, sfc: Sfc): Edit | undefined {
  const attr = tag.attrs.find(a => !a.synthetic && a.name === 'glass' && (a.value === '' || a.value === 'true'))
  if (!attr) return
  let start = attr.offset
  while (/\s/.test(sfc.template[start - 1] ?? '')) start--
  return { start, end: attr.end, text: '' }
}

function glassOnGlass(sfc: Sfc, local: Lookup): Hit[] {
  return sfc.tags.flatMap((tag): Hit[] => {
    const own = isGlass(tag)
    const inner = local(tag.name)
    if (!own && !inner?.glass) return []
    const chain = layer(tag)
    const around = chain.flatMap((ancestor, i): { sure: boolean, via?: string }[] => {
      if (isGlass(ancestor)) return [{ sure: isStaticGlass(ancestor) }]
      const wrapper = local(ancestor.name)
      return wrapper?.glassSlots.has(slotName(chain[i + 1] ?? tag)) ? [{ sure: true, via: wrapper.file }] : []
    })
    if (!around.length) return []
    const via = around.find(a => a.via)?.via
    let message = 'Glass inside glass: keep one translucent layer at a time.'
    if (!own) message = `Glass inside glass: ${inner!.file} has glass of its own and is used inside glass here.`
    else if (around.every(a => a.via)) message = `Glass inside glass: ${via} puts this slot inside glass.`
    return [{ offset: tag.offset, message, fix: own && around.some(a => a.sure) ? removeAttr(tag, sfc) : undefined }]
  })
}

const BRANCH = /^v-(if|else-if|else)$/
const branch = (tag: Tag) => tag.attrs.map(a => BRANCH.exec(a.name)?.[1]).find(Boolean)

/** The glowing tags that can be on screen together: of a `v-if` / `v-else` chain only the branch with the most. */
function mostGlow(siblings: Tag[]): Tag[] {
  const total: Tag[] = []
  let chain: Tag[] = []
  const close = () => {
    total.push(...chain)
    chain = []
  }
  for (const tag of siblings) {
    const kind = branch(tag)
    const found = [...(isGlow(tag) ? [tag] : []), ...mostGlow(tag.children)]
    if (kind === 'else-if' || kind === 'else') {
      if (found.length > chain.length) chain = found
      if (kind === 'else') close()
    }
    else {
      close()
      if (kind === 'if') chain = found
      else total.push(...found)
    }
  }
  close()
  return total
}

function glowCount({ tags }: Sfc): Hit[] {
  const glowing = mostGlow(tags.filter(tag => !tag.ancestors.length))
  return glowing.slice(GLOW_LIMIT).map(tag => ({
    offset: tag.offset,
    message: `${glowing.length} glowing elements in one file: glow belongs on the single action the screen exists for.`,
  }))
}

function gradientTextLoop({ tags }: Sfc): Hit[] {
  return tags.filter(tag => tag.name === 'ElfGradientText').flatMap((tag) => {
    const attr = tag.attrs.find(a =>
      (a.name === 'animate' && a.value !== 'once' && a.value !== 'false') || (a.name === ':animate' && a.value === 'true'))
    if (!attr) return []
    const bare = attr.name === 'animate' && attr.end === attr.offset + attr.name.length
    return [{
      offset: tag.offset,
      message: 'Gradient Text loops forever: remove `animate` or use animate="once".',
      fix: bare ? { start: attr.end, end: attr.end, text: '="once"' } : undefined,
    }]
  })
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
  sfc.tags.flatMap(tag => tag.attrs.filter(pick).map(a => ({ text: a.value, offset: a.valueOffset, tag: tag.offset })))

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

const DARK = /(?<![\w-])dark:(?=[-a-z[!@*])/g

/** Removes the class around `at`, with the white space that separated it. */
function removeClass(attr: Attr, at: number): Edit {
  const { value, valueOffset } = attr
  let start = at
  let end = at
  while (start > 0 && !/\s/.test(value[start - 1]!)) start--
  while (end < value.length && !/\s/.test(value[end]!)) end++
  if (value.slice(0, start).trim()) start = value.slice(0, start).trimEnd().length
  else end = value.length - value.slice(end).trimStart().length
  return { start: valueOffset + start, end: valueOffset + end, text: '' }
}

function darkVariant(sfc: Sfc): Hit[] {
  const message = '`dark:` variant: the theme decides light or dark.'
  const inClasses = sfc.tags.flatMap(tag => tag.attrs.filter(isClassAttr).flatMap(attr =>
    [...attr.value.matchAll(DARK)].map(m => ({
      offset: attr.valueOffset + m.index,
      tag: tag.offset,
      message,
      // Only a plain attribute: in a bound expression the class is part of code.
      fix: /^(?::|v-bind)/.test(attr.name) || attr.synthetic ? undefined : removeClass(attr, m.index),
    })),
  ))
  return [...inClasses, ...matches([...scriptStrings(sfc), ...styleValues(sfc)], DARK, () => message)]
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

export interface Options {
  compiler?: Compiler | null
  /** Looks up the local component behind a tag of this file. */
  local?: (sfc: Sfc) => Lookup
}

/** Findings of one file, and the edits that repair the fixable ones. */
function inspect(source: string, file: string, { compiler, local }: Options): { findings: Finding[], edits: Edit[], parser: Sfc['parser'] } {
  const sfc = parseSfc(source, compiler)
  const lookup = local?.(sfc) ?? (() => undefined)
  const lines = source.split('\n')
  const disabled = (rule: string, line: number) => DISABLE.exec(lines[line - 2] ?? '')?.[1] === rule
  const edits: Edit[] = []
  const findings = RULES.flatMap(({ id, severity, check }) => check(sfc, lookup).flatMap((hit) => {
    const line = lineAt(source, hit.offset)
    if (disabled(id, line) || (hit.tag !== undefined && disabled(id, lineAt(source, hit.tag)))) return []
    const fix = sfc.parser === 'vue' ? hit.fix : undefined
    if (fix) edits.push(fix)
    return [{ file, line, rule: id, severity, message: hit.message, fixable: fix !== undefined, parser: sfc.parser }]
  })).sort((a, b) => a.line - b.line)
  return { findings, edits, parser: sfc.parser }
}

export const auditSource = (source: string, file: string, options: Options = {}): Finding[] => inspect(source, file, options).findings

/** Applies the edits by offset; overlapping removals become one. */
function applyEdits(source: string, edits: Edit[]): string {
  const merged: Edit[] = []
  for (const edit of edits.toSorted((a, b) => a.start - b.start)) {
    const last = merged.at(-1)
    if (last && edit.start < last.end) last.end = Math.max(last.end, edit.end)
    else merged.push({ ...edit })
  }
  return merged.reduceRight((out, e) => out.slice(0, e.start) + e.text + out.slice(e.end), source)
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
  const paths = (args.positionals.length ? args.positionals : ['.']).map(p => resolve(ctx.cwd, p))
  const files = [...new Set(paths.flatMap(collect))].sort()
  const dirs = paths.map(p => (p.endsWith('.vue') ? dirname(p) : p))
  const compiler = loadCompiler([...dirs, ctx.cwd])
  const fix = args.flags.fix === true
  const json = args.flags.json === true
  if (!compiler) {
    if (fix) throw new CliError('--fix needs the Vue parser: `vue/compiler-sfc` was not found from this project. Install its dependencies first.')
    console.warn(c.dim('vue/compiler-sfc not found in this project: results are approximate.'))
  }

  const resolver = componentResolver([ctx.cwd, ...dirs])
  const cache = new Map<string, Inner>()
  /** One level deep: a looked-up component's own imports are not followed, so import cycles cannot recurse. */
  const local = (path: string) => (sfc: Sfc): Lookup => {
    const find = resolver(path, sfc)
    return (tag) => {
      const file = find(tag)
      if (!file || file === realpathSync(path)) return undefined
      let inner = cache.get(file)
      if (!inner) cache.set(file, inner = summarize(parseSfc(readFileSync(file, 'utf8'), compiler), basename(file)))
      return inner
    }
  }
  const run = (path: string) => inspect(readFileSync(path, 'utf8'), rel(ctx, path), { compiler, local: local(path) })

  if (fix) {
    for (const path of files) {
      const before = readFileSync(path, 'utf8')
      const { findings, edits } = run(path)
      if (!edits.length) continue
      const after = applyEdits(before, edits)
      if (!json) {
        for (const f of findings.filter(f => f.fixable)) log.info(`${ctx.dryRun ? 'would fix' : 'fixed'} ${f.file}:${f.line}  ${f.rule}`)
        if (ctx.dryRun) log.info(`${formatDiff(diffLines(before, after))}\n`)
      }
      if (!ctx.dryRun) writeFileSync(path, after)
    }
    cache.clear()
  }

  const results = files.map(run)
  const unparsed = compiler ? results.filter(r => r.parser === 'fallback').length : 0
  if (unparsed) console.warn(c.dim(`${plural(unparsed, 'file')} not parsed by vue/compiler-sfc: results for them are approximate and --fix skips them.`))
  const findings = results.flatMap(r => r.findings)
  const errors = findings.filter(f => f.severity === 'error').length
  const warnings = findings.length - errors
  const failed = errors > 0 || (args.flags.strict === true && warnings > 0)

  if (json) {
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
  const fixable = findings.filter(f => f.fixable).length
  if (fixable) log.info(`${plural(fixable, 'finding')} fixable with --fix.`)
  log.info(`${plural(files.length, 'file')}, ${plural(errors, 'error')}, ${plural(warnings, 'warning')}: ${failed ? c.red('FAIL') : c.green('PASS')}`)
  return failed ? 1 : 0
}
