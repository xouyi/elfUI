import type { InjectionKey } from 'vue'
import { inject } from 'vue'

/** Provided by `ElfTagsInputItem` so that `ElfTagsInputItemDelete` can name itself "Remove {item}". */
export const tagsInputItemContextKey: InjectionKey<{ text: () => string }> = Symbol('elf-tags-input-item')

export function useTagsInputItemContext() {
  return inject(tagsInputItemContextKey, undefined)
}
