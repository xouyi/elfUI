/**
 * Markdown to safe HTML for ElfMarkdown. `markdown-it` and `dompurify` are optional peer dependencies loaded on demand
 * with dynamic `import()`. Raw HTML in the source is disabled by default (it is escaped by the parser); with `html: true`
 * the whole output goes through DOMPurify (or a custom `sanitize`) and is dropped back to the safe mode when no sanitizer
 * is available, so unsanitized HTML is never produced.
 */

/** A rendered part of the document: HTML, or a top-level fenced code block when code blocks are split out. */
export type MarkdownSegment
  = | { type: 'html', html: string }
    | { type: 'code', code: string, lang: string, filename?: string }

export interface MarkdownRenderOptions {
  /** Allow raw HTML in the source. It is sanitized. Default `false`. */
  html?: boolean
  /** Replaces DOMPurify: receives HTML and returns safe HTML. Use it to sanitize on the server, where there is no DOM. */
  sanitize?: (html: string) => string
}

export interface MarkdownRenderer {
  /** Renders to a safe HTML string. */
  render: (source: string) => string
  /** Renders to segments, with top-level fenced code blocks split out so they can be shown with ElfCodeBlock. */
  segments: (source: string) => MarkdownSegment[]
  /** True when raw HTML is allowed and sanitized for this renderer. */
  htmlEnabled: boolean
}

interface TokenLike {
  type: string
  level: number
  info: string
  content: string
  children: TokenLike[] | null
  attrs: Array<[string, string]> | null
  attrGet: (name: string) => string | null
  attrSet: (name: string, value: string) => void
  attrJoin: (name: string, value: string) => void
}
interface MarkdownItLike {
  parse: (source: string, env: object) => TokenLike[]
  render: (source: string) => string
  renderer: {
    render: (tokens: TokenLike[], options: object, env: object) => string
    renderToken: (tokens: TokenLike[], idx: number, options: object) => string
    rules: Record<string, ((tokens: TokenLike[], idx: number, options: object, env: object, self: unknown) => string) | undefined>
  }
  options: object
  core: { ruler: { push: (name: string, fn: (state: { tokens: TokenLike[], Token: new (type: string, tag: string, nesting: number) => TokenLike }) => void) => void } }
}
type MarkdownItFactory = (options: Record<string, unknown>) => MarkdownItLike

interface PurifyLike {
  isSupported: boolean
  sanitize: (html: string, config: Record<string, unknown>) => string
  addHook: (name: string, fn: (node: Element) => void) => void
}

const external = /^(?:https?:)?\/\//i

/** Escapes the characters that matter in HTML text and attribute values. */
export function escapeHtml(text: string): string {
  return text.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;').replace(/'/g, '&#39;')
}

/** Reads the language and optional `title="..."` or `filename="..."` from a fence info string. */
export function parseFenceInfo(info: string): { lang: string, filename?: string } {
  const text = info.trim()
  const lang = /^[\w+#.-]*/.exec(text)?.[0] ?? ''
  const name = /\b(?:title|filename)=(?:"([^"]*)"|'([^']*)'|(\S+))/.exec(text)
  return { lang, filename: name ? (name[1] ?? name[2] ?? name[3]) : undefined }
}

/** Task list items: `- [ ] todo` and `- [x] done` become disabled checkboxes inside a label. */
function taskListRule(state: { tokens: TokenLike[], Token: new (type: string, tag: string, nesting: number) => TokenLike }) {
  const { tokens } = state
  for (let i = 2; i < tokens.length; i++) {
    const inline = tokens[i]!
    if (inline.type !== 'inline' || tokens[i - 1]!.type !== 'paragraph_open' || tokens[i - 2]!.type !== 'list_item_open') continue
    const first = inline.children?.[0]
    const match = first?.type === 'text' ? /^\[([ x])\]\s+/i.exec(first.content) : null
    if (!first || !match) continue
    first.content = first.content.slice(match[0].length)
    const open = new state.Token('html_inline', '', 0)
    open.content = `<label class="elf-md-task"><input type="checkbox" disabled${match[1] === ' ' ? '' : ' checked'}> `
    const close = new state.Token('html_inline', '', 0)
    close.content = '</label>'
    inline.children!.unshift(open)
    inline.children!.push(close)
    tokens[i - 2]!.attrJoin('class', 'task-list-item')
  }
}

function configure(md: MarkdownItLike) {
  const rules = md.renderer.rules
  const defaultRender = (tokens: TokenLike[], idx: number, options: object) => md.renderer.renderToken(tokens, idx, options)

  const linkOpen = rules.link_open ?? defaultRender
  rules.link_open = (tokens, idx, options, env, self) => {
    const token = tokens[idx]!
    if (external.test(token.attrGet('href') ?? '')) {
      token.attrSet('target', '_blank')
      token.attrSet('rel', 'noopener noreferrer')
    }
    return linkOpen(tokens, idx, options, env, self)
  }

  const image = rules.image ?? defaultRender
  rules.image = (tokens, idx, options, env, self) => {
    tokens[idx]!.attrSet('loading', 'lazy')
    tokens[idx]!.attrSet('decoding', 'async')
    return image(tokens, idx, options, env, self)
  }

  // Tables scroll sideways inside their own container instead of stretching the page.
  rules.table_open = () => '<div class="elf-md-table"><table>\n'
  rules.table_close = () => '</table></div>\n'

  md.core.ruler.push('elf_task_lists', taskListRule)
}

let markdownPromise: Promise<MarkdownItFactory> | undefined
function loadMarkdownIt(): Promise<MarkdownItFactory> {
  markdownPromise ??= (async () => {
    // eslint-disable-next-line ts/ban-ts-comment
    // @ts-ignore -- `markdown-it` is an optional peer dependency and may be absent from the consumer's project
    const mod = await import('markdown-it')
    return (mod.default ?? mod) as unknown as MarkdownItFactory
  })()
  markdownPromise.catch(() => {
    markdownPromise = undefined
  })
  return markdownPromise
}

let purifyPromise: Promise<PurifyLike | null> | undefined
function loadPurify(): Promise<PurifyLike | null> {
  purifyPromise ??= (async () => {
    try {
      // eslint-disable-next-line ts/ban-ts-comment
      // @ts-ignore -- `dompurify` is an optional peer dependency and may be absent from the consumer's project
      const mod = await import('dompurify')
      const factory = (mod.default ?? mod) as unknown as ((window: Window) => PurifyLike) & PurifyLike
      // A private instance: hooks added here never leak into other users of DOMPurify.
      const purify: PurifyLike = typeof window === 'undefined' ? factory : factory(window)
      if (!purify.isSupported) return null
      purify.addHook('afterSanitizeAttributes', (node) => {
        if (node.tagName === 'A') {
          if (external.test(node.getAttribute('href') ?? '')) {
            node.setAttribute('target', '_blank')
            node.setAttribute('rel', 'noopener noreferrer')
          }
          else {
            node.removeAttribute('target')
          }
        }
        if (node.tagName === 'IMG') node.setAttribute('loading', 'lazy')
      })
      return purify
    }
    catch {
      return null
    }
  })()
  return purifyPromise
}

const purifyConfig = {
  USE_PROFILES: { html: true },
  ADD_ATTR: ['target'],
  FORBID_TAGS: ['style', 'form', 'button', 'textarea', 'select', 'option'],
  FORBID_ATTR: ['style', 'srcset'],
}

/**
 * Loads `markdown-it` (and DOMPurify when `html` is on) and returns a synchronous renderer. Rejects when `markdown-it`
 * is not installed.
 */
export async function loadMarkdownRenderer(options: MarkdownRenderOptions = {}): Promise<MarkdownRenderer> {
  const MarkdownIt = await loadMarkdownIt()
  let sanitize: ((html: string) => string) | null = null
  if (options.html) {
    if (options.sanitize) {
      sanitize = options.sanitize
    }
    else {
      const purify = await loadPurify()
      if (purify) sanitize = html => purify.sanitize(html, purifyConfig)
    }
  }
  // Raw HTML only when a sanitizer is in place; otherwise the parser escapes it.
  const htmlEnabled = !!(options.html && sanitize)
  const md = new (MarkdownIt as unknown as new (o: Record<string, unknown>) => MarkdownItLike)({ html: htmlEnabled, linkify: true, breaks: false })
  configure(md)
  const clean = (html: string) => (sanitize ? sanitize(html) : html)
  const renderTokens = (tokens: TokenLike[]) => clean(md.renderer.render(tokens, md.options, {}))

  return {
    htmlEnabled,
    render: source => renderTokens(md.parse(source, {})),
    segments(source) {
      const tokens = md.parse(source, {})
      const out: MarkdownSegment[] = []
      let pending: TokenLike[] = []
      const flush = () => {
        if (pending.length) out.push({ type: 'html', html: renderTokens(pending) })
        pending = []
      }
      for (const token of tokens) {
        if (token.type === 'fence' && token.level === 0) {
          flush()
          const { lang, filename } = parseFenceInfo(token.info)
          out.push({ type: 'code', code: token.content.replace(/\n$/, ''), lang, filename })
        }
        else {
          pending.push(token)
        }
      }
      flush()
      return out
    },
  }
}

/** Renders Markdown to safe HTML in one call. Rejects when `markdown-it` is not installed. */
export async function renderMarkdown(source: string, options: MarkdownRenderOptions = {}): Promise<string> {
  return (await loadMarkdownRenderer(options)).render(source)
}
