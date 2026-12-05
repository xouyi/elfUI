/**
 * Syntax highlighting for ElfCodeBlock. Shiki is an optional peer dependency, loaded on demand: the core, the JavaScript
 * regex engine and only the grammar of the requested language are fetched with dynamic `import()`, so apps that never
 * highlight pay nothing. The theme is Shiki's CSS-variables theme with the prefix `--elf-code-`; the variables are mapped
 * to ElfUI tokens in `styles.css`, so the colours follow every theme (light and dark) without re-highlighting.
 */

/** A highlighted run of text. `color` is a CSS value such as `var(--elf-code-token-keyword)`; `fontStyle` is Shiki's bit flags (1 italic, 2 bold, 4 underline). */
export interface CodeToken {
  content: string
  color?: string
  fontStyle?: number
}

/** One line of code as tokens. */
export type CodeLine = CodeToken[]

/** A line selection: single numbers and `'from-to'` ranges, 1-based, for example `[2, '4-6']`. */
export type CodeLineRanges = Array<number | string>

/** Splits code into lines without any highlighting. A single trailing newline does not add an empty line. */
export function plainLines(code: string): CodeLine[] {
  const text = code.replace(/\r\n?/g, '\n').replace(/\n$/, '')
  return text.split('\n').map(content => [{ content }])
}

/** Expands `[2, '4-6']` to the set `{2, 4, 5, 6}`. Invalid entries are ignored; `'6-4'` is read as `4-6`. */
export function parseLineRanges(ranges: CodeLineRanges | undefined): Set<number> {
  const lines = new Set<number>()
  for (const entry of ranges ?? []) {
    if (typeof entry === 'number') {
      if (Number.isInteger(entry) && entry > 0) lines.add(entry)
      continue
    }
    const match = /^\s*(\d+)\s*(?:-\s*(\d+))?\s*$/.exec(entry)
    if (!match) continue
    const from = Number(match[1])
    const to = Number(match[2] ?? match[1])
    for (let n = Math.max(1, Math.min(from, to)); n <= Math.max(from, to) && n < 100000; n++) lines.add(n)
  }
  return lines
}

interface HighlighterLike {
  codeToTokensBase: (code: string, options: { lang: string, theme: string }) => CodeLine[]
  loadLanguage: (...langs: unknown[]) => Promise<void>
  getLoadedLanguages: () => string[]
}

let highlighterPromise: Promise<HighlighterLike> | undefined
let languages: Record<string, () => Promise<unknown>> | undefined

const themeName = 'elf-tokens'

function getHighlighter(): Promise<HighlighterLike> {
  highlighterPromise ??= (async () => {
    // Optional peer dependency: the specifiers are literals so bundlers can split them into lazy chunks.
    // eslint-disable-next-line ts/ban-ts-comment
    // @ts-ignore -- `shiki` is an optional peer dependency and may be absent from the consumer's project
    const core = await import('shiki/core')
    // eslint-disable-next-line ts/ban-ts-comment
    // @ts-ignore -- optional peer dependency
    const engine = await import('shiki/engine/javascript')
    // eslint-disable-next-line ts/ban-ts-comment
    // @ts-ignore -- optional peer dependency
    const langs = await import('shiki/langs')
    languages = langs.bundledLanguages as Record<string, () => Promise<unknown>>
    const theme = core.createCssVariablesTheme({ name: themeName, variablePrefix: '--elf-code-', variableDefaults: {}, fontStyle: true })
    return await core.createHighlighterCore({ themes: [theme], langs: [], engine: engine.createJavaScriptRegexEngine() }) as unknown as HighlighterLike
  })()
  highlighterPromise.catch(() => {
    highlighterPromise = undefined
  })
  return highlighterPromise
}

/**
 * Highlights `code` as `lang` and resolves to tokens per line, or to `null` when Shiki is not installed, the language is
 * unknown or highlighting fails (the caller keeps showing the plain code). Never throws.
 */
export async function highlightCode(code: string, lang: string): Promise<CodeLine[] | null> {
  try {
    const highlighter = await getHighlighter()
    const id = lang.toLowerCase()
    if (!highlighter.getLoadedLanguages().includes(id)) {
      const load = languages?.[id]
      if (!load) return null
      await highlighter.loadLanguage(load())
    }
    const text = code.replace(/\r\n?/g, '\n').replace(/\n$/, '')
    return highlighter.codeToTokensBase(text, { lang: id, theme: themeName })
  }
  catch {
    return null
  }
}
