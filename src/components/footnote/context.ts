import type { InjectionKey, VNodeChild } from 'vue'
import { inject, shallowReactive } from 'vue'

/** One numbered note: its content and the ids of every reference to it, in document order. */
export interface FootnoteEntry {
  /** The `id` the author gave the footnote. */
  id: string
  /** Unique ids of the in-text references that point at this note. The first one is the primary reference. */
  refs: string[]
  /** Renders the note text. Called by `ElfReferences`. */
  content?: () => VNodeChild
}

export interface NotesContext {
  /** Prefix that keeps DOM ids unique when several articles share a page. */
  prefix: string
  footnotes: FootnoteEntry[]
  /** Unique keys of the numbered sidenotes, in document order. */
  sidenotes: string[]
  /** Adds a reference to a footnote, creating the note on first use. */
  registerFootnote: (id: string, refId: string, content?: () => VNodeChild) => void
  unregisterFootnote: (id: string, refId: string) => void
  registerSidenote: (key: string) => void
  unregisterSidenote: (key: string) => void
}

export const notesContextKey: InjectionKey<NotesContext> = Symbol('elf-notes')

/** Creates the registry that numbers footnotes and sidenotes in the order they are set up, which is document order. */
export function createNotesContext(prefix: string): NotesContext {
  const footnotes = shallowReactive<FootnoteEntry[]>([])
  const sidenotes = shallowReactive<string[]>([])
  return {
    prefix,
    footnotes,
    sidenotes,
    registerFootnote(id, refId, content) {
      const found = footnotes.find(entry => entry.id === id)
      if (!found) {
        footnotes.push({ id, refs: [refId], content })
        return
      }
      found.refs = [...found.refs, refId]
      if (!found.content && content) found.content = content
      // Replace the entry so shallow readers see the change.
      footnotes.splice(footnotes.indexOf(found), 1, { ...found })
    },
    unregisterFootnote(id, refId) {
      const index = footnotes.findIndex(entry => entry.id === id)
      if (index < 0) return
      const refs = footnotes[index]!.refs.filter(r => r !== refId)
      if (refs.length === 0) footnotes.splice(index, 1)
      else footnotes.splice(index, 1, { ...footnotes[index]!, refs })
    },
    registerSidenote(key) {
      if (!sidenotes.includes(key)) sidenotes.push(key)
    },
    unregisterSidenote(key) {
      const index = sidenotes.indexOf(key)
      if (index >= 0) sidenotes.splice(index, 1)
    },
  }
}

/** Reads the nearest `ElfNotes` registry, or `null` when there is none. */
export function useNotes(): NotesContext | null {
  return inject(notesContextKey, null)
}

/** DOM id of a note in the references list. */
export function footnoteNoteId(prefix: string, id: string): string {
  return `${prefix}-note-${id}`
}

/** DOM id of the nth (0-based) in-text reference of a footnote. */
export function footnoteRefId(prefix: string, id: string, index: number): string {
  return index === 0 ? `${prefix}-ref-${id}` : `${prefix}-ref-${id}-${index + 1}`
}
