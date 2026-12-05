import type { ComputedRef, InjectionKey, Ref } from 'vue'
import { inject, shallowReactive } from 'vue'

/** Shared state of one `ElfCommand`: the search text, the filter and the visibility of every registered item. */
export interface CommandContext {
  /** Current search text. */
  search: Ref<string>
  /** When `false`, items are never hidden by the search text. */
  shouldFilter: Ref<boolean>
  /** Returns `true` when an item's searchable text matches the search text. */
  filter: (searchable: string, search: string) => boolean
  /** Visibility of every item, by id. */
  items: Map<string, ComputedRef<boolean>>
  /** Number of items that currently match. */
  visibleCount: ComputedRef<number>
  /** Id of the list element, used for `aria-controls` on the input. */
  listId: string
  /** Highlights the first visible item. */
  highlightFirst: () => void
}

export interface CommandGroupContext {
  items: Map<string, ComputedRef<boolean>>
}

export const commandContextKey: InjectionKey<CommandContext> = Symbol('ElfCommandContext')
export const commandGroupContextKey: InjectionKey<CommandGroupContext> = Symbol('ElfCommandGroupContext')

/** Reads the nearest `ElfCommand`, or `null` outside one. */
export function useCommandContext(): CommandContext | null {
  return inject(commandContextKey, null)
}

export function createItemRegistry() {
  return shallowReactive(new Map<string, ComputedRef<boolean>>())
}

/** Default matcher: case-insensitive, accent-insensitive substring search over the item's searchable text. */
export function defaultCommandFilter(searchable: string, search: string): boolean {
  const normalize = (value: string) => value.normalize('NFD').replace(/\p{Diacritic}/gu, '').toLocaleLowerCase()
  return normalize(searchable).includes(normalize(search.trim()))
}
