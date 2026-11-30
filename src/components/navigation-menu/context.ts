import type { InjectionKey, Ref } from 'vue'

/** Provided by `ElfNavigationMenu`: whether the shared viewport is on and whether the root asked for glass. */
export interface NavigationMenuContext {
  viewport: Ref<boolean>
  glass: Ref<boolean>
}

export const navigationMenuContextKey: InjectionKey<NavigationMenuContext> = Symbol('elf-navigation-menu')
