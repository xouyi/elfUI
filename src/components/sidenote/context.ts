import type { ComputedRef, InjectionKey, Ref } from 'vue'
import { inject } from 'vue'

export interface SidenoteContext {
  /** DOM id of the note element. */
  noteId: string
  /** Narrow layout only: whether the inline note is shown. */
  open: Ref<boolean>
  /** True from the `lg` breakpoint, where the note sits in the margin and is always visible. */
  wide: Ref<boolean>
  /** Visible marker text: the number, or the `marker` prop. */
  marker: ComputedRef<string>
  /** Spoken number, `undefined` for an unnumbered note. */
  number: ComputedRef<number | undefined>
  toggle: () => void
}

export const sidenoteContextKey: InjectionKey<SidenoteContext> = Symbol('elf-sidenote')

export function useSidenote(): SidenoteContext {
  const context = inject(sidenoteContextKey, null)
  if (!context) throw new Error('ElfSidenoteRef must be used inside ElfSidenote.')
  return context
}
