import type { HTMLAttributes } from 'vue'
import type { CodeLineRanges } from './highlight'

export { default as CodeBlock } from './CodeBlock.vue'
export { default as CodeBlockTabs } from './CodeBlockTabs.vue'
export { highlightCode, parseLineRanges, plainLines } from './highlight'
export type { CodeLine, CodeLineRanges, CodeToken } from './highlight'

export interface CodeBlockProps {
  /** The source code to show. */
  code: string
  /** Language id used for highlighting (`ts`, `vue`, `bash`, `json`, ...). Without it, or when Shiki is not installed, the code is shown unhighlighted. It is also shown in the header. */
  lang?: string
  /** File name shown in the header. It also names the scrollable region. */
  filename?: string
  /** Show the header with the file name and language. The copy button then moves into the top corner of the code. */
  header?: boolean
  /** Show line numbers. */
  lineNumbers?: boolean
  /** Lines to emphasise, 1-based: single numbers and ranges, for example `[2, '4-6']`. */
  highlightLines?: CodeLineRanges
  /** Wrap long lines instead of scrolling sideways. */
  wrap?: boolean
  /** Maximum height of the code area, a CSS length or a number of pixels. Longer code scrolls inside an ElfScrollArea. */
  maxHeight?: string | number
  /** Show the copy button. */
  copyable?: boolean
  /** Accessible name of the copy button. Defaults to the locale message `copyCode`. */
  copyLabel?: string
  /** Text announced after copying. Defaults to the locale message `copied`. */
  copiedLabel?: string
  /**
   * Frosted-glass surface: a translucent background with a backdrop blur, a soft edge and an inner top highlight, drawn
   * from the theme tokens `--elf-glass-*`. Use it over imagery or gradients. It falls back to the opaque surface when
   * `backdrop-filter` is unsupported, under `prefers-reduced-transparency: reduce` and in forced-colors mode. The block renders `data-glass`.
   */
  glass?: boolean
  /** Extra classes, merged with the base classes through `cn()`. */
  class?: HTMLAttributes['class']
}

export interface CodeBlockFile {
  /** Tab label and file name. Also the value that identifies the tab. */
  filename: string
  /** The source code of the file. */
  code: string
  /** Language id for highlighting. */
  lang?: string
}

export interface CodeBlockTabsProps {
  /** The files, one tab each. */
  files: CodeBlockFile[]
  /** Selected file name, bound with `v-model`. */
  modelValue?: string
  /** Initially selected file name when uncontrolled. Defaults to the first file. */
  defaultValue?: string
  /** Accessible name of the tab list. */
  label?: string
  /** Show line numbers in every file. */
  lineNumbers?: boolean
  /** Wrap long lines in every file. */
  wrap?: boolean
  /** Maximum height of the code area. */
  maxHeight?: string | number
  /** Frosted-glass surface, see ElfCodeBlock. */
  glass?: boolean
  /** Extra classes, merged with the base classes through `cn()`. */
  class?: HTMLAttributes['class']
}
