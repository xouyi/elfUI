import type { InjectionKey } from 'vue'
import { inject } from 'vue'

/** Provided by `ElfPinInput` so that every `ElfPinInputSlot` shares the glass surface and the invalid state. */
export interface PinInputContext {
  glass: () => boolean
  invalid: () => boolean
}

export const pinInputContextKey: InjectionKey<PinInputContext> = Symbol('elf-pin-input')

export function usePinInputContext(): PinInputContext | undefined {
  return inject(pinInputContextKey, undefined)
}
