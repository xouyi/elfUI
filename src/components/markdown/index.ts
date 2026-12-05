import type { HTMLAttributes } from 'vue'

export { default as Markdown } from './Markdown.vue'
export { loadMarkdownRenderer, renderMarkdown } from './markdown'
export type { MarkdownRenderer, MarkdownRenderOptions, MarkdownSegment } from './markdown'

export interface MarkdownProps {
  /** The Markdown text. */
  source: string
  /**
   * Allow raw HTML in the source. Default `false`: HTML is shown as text. When `true` the output is sanitized with
   * DOMPurify (scripts, event handlers and `javascript:` URLs are removed). Sanitizing needs a DOM, so with `html` the
   * sanitized result appears after mount; before that, and without DOMPurify, the safe rendering is used.
   */
  html?: boolean
  /** Replaces DOMPurify. Receives HTML and returns safe HTML, for example `isomorphic-dompurify`. Only used with `html`. */
  sanitize?: (html: string) => string
  /** Render top-level fenced code blocks with ElfCodeBlock (header, copy button, highlighting). A fence info such as `ts title="app.ts"` sets the file name. */
  codeBlock?: boolean
  /**
   * Frosted-glass surface: a translucent background with a backdrop blur, a soft edge and an inner top highlight, drawn
   * from the theme tokens `--elf-glass-*`. Use it over imagery or gradients. It falls back to the opaque surface when
   * `backdrop-filter` is unsupported, under `prefers-reduced-transparency: reduce` and in forced-colors mode. The element renders `data-glass`.
   */
  glass?: boolean
  /** Extra classes, merged with the base classes through `cn()`. */
  class?: HTMLAttributes['class']
}
