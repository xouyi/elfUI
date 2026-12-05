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
}
