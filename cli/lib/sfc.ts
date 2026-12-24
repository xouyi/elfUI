/**
 * Just enough Vue SFC reading for `elfui audit`: blocks, template tags with their nesting, and line numbers.
 * `parseSfc` is the one interface for the rules. It uses the project's `vue/compiler-sfc` when one is given,
 * and a pattern-based scanner otherwise, so both produce the same shape.
 */
import { createRequire } from 'node:module'
import { join, sep } from 'node:path'
import type * as CompilerSfc from 'vue/compiler-sfc'
import { objectProps } from './edit'

export type Compiler = typeof CompilerSfc

export interface Block {
  /** Text of the block, at `offset` in the file. */
  text: string
  offset: number
}

export interface Attr {
  name: string
  value: string
  offset: number
  /** Index just after the attribute. */
  end: number
  valueOffset: number
  /** Read out of a `v-bind="{ ... }"` object, so there is no attribute of its own to edit. */
  synthetic?: boolean
}

export interface Tag {
  /** PascalCase whatever the template wrote (`elf-stat-card` and `ElfStatCard` are the same). */
  name: string
  attrs: Attr[]
  offset: number
  /** Enclosing tags, outermost first. */
  ancestors: Tag[]
  children: Tag[]
}

export interface Sfc {
  parser: 'vue' | 'fallback'
  /** The file without its script and style blocks and without HTML comments; same length and line breaks. */
  template: string
  scripts: Block[]
  styles: Block[]
  tags: Tag[]
}

/** The compiler the audited project has installed: resolved from the first of `dirs` that can see `vue`. */
export function loadCompiler(dirs: string[]): Compiler | null {
  for (const dir of dirs) {
    try {
      // Not named `require`, so the bundler leaves `vue` out of the CLI.
      const fromProject = createRequire(join(dir, 'package.json'))
      const found = fromProject.resolve('vue/compiler-sfc')
      // Bun also resolves packages nobody installed, from its global cache.
      if (found.includes(`${sep}node_modules${sep}`)) return fromProject(found) as Compiler
    }
    catch {}
  }
  return null
}

const blank = (text: string) => text.replaceAll(/[^\n]/g, ' ')

const BLOCK = /^<(script|style)\b[^>]*>([\s\S]*?)<\/\1>/gm
const COMMENT = /<!--[\s\S]*?-->/g
const TAG = /<(\/?)([a-z][\w.:-]*)((?:\s+[^\s"'=<>/]+(?:\s*=\s*(?:"[^"]*"|'[^']*'|[^\s"'=<>`]+))?)*)\s*(\/?)>/gi
const ATTR = /([^\s"'=<>/]+)(?:\s*=\s*(?:"([^"]*)"|'([^']*)'|([^\s"'=<>`]+)))?/g
const VOID = new Set(['area', 'base', 'br', 'col', 'embed', 'hr', 'img', 'input', 'link', 'meta', 'source', 'track', 'wbr'])

export const pascal = (name: string) => name.replaceAll(/(^|-)(\w)/g, (_, __, ch: string) => ch.toUpperCase())

function toAttr(m: RegExpExecArray, base: number): Attr {
  const value = m[2] ?? m[3] ?? m[4] ?? ''
  const offset = base + m.index
  const quoted = m[2] !== undefined || m[3] !== undefined
  return { name: m[1]!, value, offset, end: offset + m[0].length, valueOffset: offset + m[0].length - value.length - (quoted ? 1 : 0) }
}

/** `v-bind="{ glass: true, class: 'x' }"` also reads as `:glass` and `:class`. */
function expandBind(attrs: Attr[]): Attr[] {
  return attrs.flatMap((attr) => {
    const open = attr.value.indexOf('{')
    if (attr.name !== 'v-bind' || open === -1 || attr.value.slice(0, open).trim()) return [attr]
    const props = objectProps(attr.value, open)?.props ?? []
    return [attr, ...props.flatMap((p) => {
      const raw = attr.value.slice(p.valueStart, p.valueEnd).trim()
      const key = p.key || (/^[a-z_]\w*$/i.test(raw) ? raw : '')
      return key ? [{ ...attr, name: `:${key}`, value: raw, synthetic: true }] : []
    })]
  })
}

function scan(source: string): Omit<Sfc, 'parser' | 'template'> {
  const scripts: Block[] = []
  const styles: Block[] = []
  const markup = source
    .replace(BLOCK, (all, kind: string, text: string, start: number) => {
      const offset = start + all.indexOf('>') + 1
      ;(kind === 'script' ? scripts : styles).push({ text, offset })
      return blank(all)
    })
    .replace(COMMENT, blank)

  const tags: Tag[] = []
  const stack: Tag[] = []
  for (const m of markup.matchAll(TAG)) {
    const [, closing, raw, attrText, selfClosing] = m
    const name = pascal(raw!)
    if (closing) {
      const open = stack.findLastIndex(t => t.name === name)
      if (open !== -1) stack.length = open
      continue
    }
    const attrStart = m.index + 1 + raw!.length
    const attrs = expandBind([...attrText!.matchAll(ATTR)].map(a => toAttr(a, attrStart)))
    const tag: Tag = { name, attrs, offset: m.index, ancestors: [...stack], children: [] }
    stack.at(-1)?.children.push(tag)
    tags.push(tag)
    if (!selfClosing && !VOID.has(raw!.toLowerCase())) stack.push(tag)
  }
  return { scripts, styles, tags }
}

/** null: the compiler reports errors, or the template is not inline HTML. */
function compile(source: string, compiler: Compiler): Omit<Sfc, 'parser' | 'template'> | null {
  const { descriptor, errors } = compiler.parse(source, { sourceMap: false })
  const { template, script, scriptSetup, styles } = descriptor
  if (errors.length || (template && !template.ast)) return null
  const block = (b: { content: string, loc: { start: { offset: number } } }): Block => ({ text: b.content, offset: b.loc.start.offset })

  const tags: Tag[] = []
  type Node = NonNullable<NonNullable<typeof template>['ast']>['children'][number]
  const walk = (nodes: Node[], ancestors: Tag[]): Tag[] => nodes.flatMap((node) => {
    if (node.type !== 1) return []
    const attrs = expandBind(node.props.map(p => toAttr(new RegExp(ATTR.source).exec(p.loc.source)!, p.loc.start.offset)))
    const tag: Tag = { name: pascal(node.tag), attrs, offset: node.loc.start.offset, ancestors, children: [] }
    tags.push(tag)
    tag.children = walk(node.children, [...ancestors, tag])
    return [tag]
  })
  walk(template?.ast?.children ?? [], [])
  return { scripts: [script, scriptSetup].flatMap(b => (b ? [block(b)] : [])), styles: styles.map(block), tags }
}

export function parseSfc(source: string, compiler: Compiler | null = null): Sfc {
  const compiled = compiler && compile(source, compiler)
  const parts = compiled || scan(source)
  let template = source
  for (const b of [...parts.scripts, ...parts.styles]) template = template.slice(0, b.offset) + blank(b.text) + template.slice(b.offset + b.text.length)
  return { parser: compiled ? 'vue' : 'fallback', ...parts, template: template.replace(COMMENT, blank) }
}

export function lineAt(source: string, offset: number): number {
  let line = 1
  for (let i = source.indexOf('\n'); i !== -1 && i < offset; i = source.indexOf('\n', i + 1)) line++
  return line
}
