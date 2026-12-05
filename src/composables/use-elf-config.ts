import type { ComputedRef, InjectionKey, MaybeRefOrGetter } from 'vue'
import { computed, hasInjectionContext, inject, provide, toValue } from 'vue'

/** Where an overlay is teleported: a CSS selector (`'#elf-portal'`) or an element. */
export type ElfPortalTarget = string | HTMLElement

/** Props shared by every overlay content component (`ElfDialogContent`, `ElfPopoverContent`...). */
export interface ElfPortalProps {
  /**
   * Teleport target of this overlay: a CSS selector or an element. Overrides `portalTo` of `ElfConfigProvider`;
   * both default to `body`.
   */
  portalTo?: ElfPortalTarget
}

/** Delay in milliseconds before a tooltip opens when nothing else sets it. */
export const elfDefaultTooltipDelay = 400

export interface ElfConfig {
  /** Teleport target of every overlay. `undefined` means `body`. */
  portalTo: ElfPortalTarget | undefined
  /** Delay in milliseconds before a tooltip opens. */
  tooltipDelay: number
}

export const ElfConfigKey: InjectionKey<ComputedRef<Partial<ElfConfig>>> = Symbol('ElfConfig')

export interface UseElfConfigReturn {
  /** Teleport target of every overlay; `body` unless an `ElfConfigProvider` sets `portalTo`. */
  portalTo: ComputedRef<ElfPortalTarget>
  /** Delay in milliseconds before a tooltip opens; 400 unless an `ElfConfigProvider` sets `tooltipDelay`. */
  tooltipDelay: ComputedRef<number>
}

/** Reads the global defaults of the nearest `ElfConfigProvider`. Safe without a provider (returns the defaults). */
export function useElfConfig(): UseElfConfigReturn {
  const injected = hasInjectionContext() ? inject(ElfConfigKey, null) : null
  return {
    portalTo: computed(() => injected?.value.portalTo ?? 'body'),
    tooltipDelay: computed(() => injected?.value.tooltipDelay ?? elfDefaultTooltipDelay),
  }
}

/** Provides global defaults to every ElfUI component below the current component. Nested providers inherit what they leave unset. */
export function provideElfConfig(config: MaybeRefOrGetter<Partial<ElfConfig>>): ComputedRef<Partial<ElfConfig>> {
  const parent = hasInjectionContext() ? inject(ElfConfigKey, null) : null
  const merged = computed(() => {
    const own = toValue(config)
    return {
      portalTo: own.portalTo ?? parent?.value.portalTo,
      tooltipDelay: own.tooltipDelay ?? parent?.value.tooltipDelay,
    }
  })
  provide(ElfConfigKey, merged)
  return merged
}
