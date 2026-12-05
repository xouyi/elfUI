import type { ConfigProviderProps as RekaConfigProviderProps } from 'reka-ui'
import type { ElfPortalTarget } from '../../composables/use-elf-config'
import type { ElfLocale, ElfLocaleCode } from '../../composables/use-elf-locale'

export { default as ConfigProvider } from './ConfigProvider.vue'

export interface ConfigProviderProps {
  /**
   * Language of every built-in ElfUI text (close buttons, loading labels, pagination, empty states, date pickers...).
   * A built-in code (`en`, `tr`) or a locale made with `defineElfLocale()`. Defaults to English.
   */
  locale?: ElfLocaleCode | ElfLocale | string
  /** Writing direction. Defaults to the locale's direction. */
  dir?: 'ltr' | 'rtl'
  /**
   * Teleport target of every overlay (dialogs, sheets, popovers, menus, select and combobox lists, tooltips, toasts):
   * a CSS selector or an element. Defaults to `body`. A component's own `portalTo` prop wins.
   */
  portalTo?: ElfPortalTarget
  /** Delay in milliseconds before a tooltip opens. Defaults to 400. `ElfTooltipProvider`'s `delayDuration` wins. */
  tooltipDelay?: number
  /** Lock the body scroll while a modal overlay is open (passed to Reka UI). Defaults to `true`. */
  scrollBody?: RekaConfigProviderProps['scrollBody']
  /** Id generator, for example Vue's `useId` or Nuxt's, to keep generated ids identical on server and client. */
  useId?: () => string
}
