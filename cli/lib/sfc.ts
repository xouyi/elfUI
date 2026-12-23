/** Just enough Vue SFC scanning for `elfui audit`: blocks, template tags with their nesting, and line numbers. */

export interface Block {
  /** Text of the block, at `offset` in the file. */
  text: string
  offset: number
}

export interface Attr {
  name: string
  value: string
  offset: number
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
  /** The file without its script and style blocks and without HTML comments; same length and line breaks. */
  template: string
  scripts: Block[]
  styles: Block[]
  tags: Tag[]
}

const blank = (text: string) => text.replaceAll(/[^\n]/g, ' ')

const BLOCK = /^<(script|style)\b[^>]*>([\s\S]*?)<\/\1>/gm
const COMMENT = /<!--[\s\S]*?-->/g
const TAG = /<(\/?)([a-z][\w.:-]*)((?:\s+[^\s"'=<>/]+(?:\s*=\s*(?:"[^"]*"|'[^']*'|[^\s"'=<>`]+))?)*)\s*(\/?)>/gi
const ATTR = /([^\s"'=<>/]+)(?:\s*=\s*(?:"([^"]*)"|'([^']*)'|([^\s"'=<>`]+)))?/g
const VOID = new Set(['area', 'base', 'br', 'col', 'embed', 'hr', 'img', 'input', 'link', 'meta', 'source', 'track', 'wbr'])

const pascal = (name: string) => name.replaceAll(/(^|-)(\w)/g, (_, __, ch: string) => ch.toUpperCase())

export function parseSfc(source: string): Sfc {
  const scripts: Block[] = []
  const styles: Block[] = []
  const template = source
    .replace(BLOCK, (all, kind: string, text: string, start: number) => {
      const offset = start + all.indexOf('>') + 1
      ;(kind === 'script' ? scripts : styles).push({ text, offset })
      return blank(all)
    })
    .replace(COMMENT, blank)

  const tags: Tag[] = []
  const stack: Tag[] = []
  for (const m of template.matchAll(TAG)) {
    const [, closing, raw, attrText, selfClosing] = m
    const name = pascal(raw!)
    if (closing) {
      const open = stack.findLastIndex(t => t.name === name)
      if (open !== -1) stack.length = open
      continue
    }
    const attrStart = m.index + 1 + raw!.length
    const attrs = [...attrText!.matchAll(ATTR)].map(a => ({ name: a[1]!, value: a[2] ?? a[3] ?? a[4] ?? '', offset: attrStart + a.index }))
    const tag: Tag = { name, attrs, offset: m.index, ancestors: [...stack], children: [] }
    stack.at(-1)?.children.push(tag)
    tags.push(tag)
    if (!selfClosing && !VOID.has(raw!.toLowerCase())) stack.push(tag)
  }
  return { template, scripts, styles, tags }
}

export function lineAt(source: string, offset: number): number {
  let line = 1
  for (let i = source.indexOf('\n'); i !== -1 && i < offset; i = source.indexOf('\n', i + 1)) line++
  return line
}
