import type { HTMLAttributes } from 'vue'

export { createNotesContext, footnoteNoteId, footnoteRefId, notesContextKey, useNotes } from './context'
export type { FootnoteEntry, NotesContext } from './context'
export { default as Footnote } from './Footnote.vue'
export { default as Notes } from './Notes.vue'
export { default as References } from './References.vue'

export interface NotesProps {
  /** Element to render. */
  as?: string
  /** Extra classes, merged with the base classes through `cn()`. */
  class?: HTMLAttributes['class']
}

export interface FootnoteProps {
  /**
   * Identifier of the note. Use the same `id` again to cite the same note a second time: it keeps its number and the
   * references list gets one back-link per citation.
   */
  id: string
  /** Extra classes for the in-text reference. */
  class?: HTMLAttributes['class']
}

export interface ReferencesProps {
  /** Heading text. Defaults to the locale message "References". */
  title?: string
  /** Heading element, so the title fits the heading levels of the page. */
  as?: 'h2' | 'h3' | 'h4' | 'h5' | 'h6' | 'p'
  /** Extra classes, merged with the base classes through `cn()`. */
  class?: HTMLAttributes['class']
}
