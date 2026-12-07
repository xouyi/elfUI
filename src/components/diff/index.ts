import type { HTMLAttributes } from 'vue'
import type { DiffGranularity } from './diff'

export { default as Diff } from './Diff.vue'
export { DIFF_TOKEN_LIMIT, diffText, myers, tokenizeLines, tokenizeWords } from './diff'
export type { DiffGranularity, DiffKind, DiffSegment } from './diff'

export type DiffMode = 'inline' | 'split'

/** Built-in texts of the diff. Each defaults to the locale message. */
export interface DiffLabels {
  /** Accessible name of the whole diff. */
  diff?: string
  /** Hidden text spoken before an insertion. */
  added?: string
  /** Hidden text spoken before a deletion. */
  removed?: string
  /** Heading of the left column in split mode. */
  before?: string
  /** Heading of the right column in split mode. */
  after?: string
  /** Shown when both texts are the same. */
  noChanges?: string
}

export interface DiffProps {
  /** The original text. */
  before: string
  /** The changed text. */
  after: string
  /** `inline` shows one text with deletions and insertions in place; `split` shows the two texts side by side (stacked on narrow screens). */
  mode?: DiffMode
  /** `word` marks changed words and punctuation; `line` marks changed lines and puts a +/- gutter on them. Texts over 4000 tokens count as fully replaced. */
  granularity?: DiffGranularity
  /** Replacements for the built-in texts. */
  labels?: DiffLabels
  /** Extra classes, merged with the base classes through `cn()`. */
  class?: HTMLAttributes['class']
}
