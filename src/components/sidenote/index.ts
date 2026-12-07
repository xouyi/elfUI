import type { HTMLAttributes } from 'vue'

export { sidenoteContextKey, useSidenote } from './context'
export type { SidenoteContext } from './context'
export { default as Sidenote } from './Sidenote.vue'
export { default as SidenoteRef } from './SidenoteRef.vue'

export interface SidenoteProps {
  /** DOM id of the note, which the marker points at with `aria-describedby`. Generated when omitted. */
  id?: string
  /**
   * Number the note in document order. Numbering needs an `ElfNotes` ancestor, which also numbers footnotes; without one
   * the note keeps the `marker` symbol.
   */
  numbered?: boolean
  /** Symbol shown as the marker of an unnumbered note. */
  marker?: string
  /** Margin the note sits in from the `lg` breakpoint: the end side (right in left-to-right text) or the start side. */
  side?: 'end' | 'start'
  /** Extra classes for the note, merged with the base classes through `cn()`. */
  class?: HTMLAttributes['class']
}

export interface SidenoteRefProps {
  /** Extra classes for the marker button. */
  class?: HTMLAttributes['class']
}
