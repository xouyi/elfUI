import type { ElfTheme } from '../lib/themes'
import type { ElfThemePersist } from '../composables/use-elf-theme'
import { addComponentsDir, addImports, addPlugin, createResolver, defineNuxtModule } from '@nuxt/kit'
import { elfThemeBootScript } from '../composables/use-elf-theme'
import { isElfTheme } from '../lib/themes'
import { elfInternalComponents } from './internal-components'

export type { ElfTheme, ElfThemePersist }

export interface ModuleOptions {
  /** Default theme, applied through `data-theme` on `<html>` until a visitor chooses another. */
  theme: ElfTheme | (string & {})
  /**
   * Further themes to bundle and let `useElfTheme()` / `<ElfThemeSwitcher>` switch to. Defaults to the selected theme only.
   * A name that is not a shipped theme is a custom theme: its CSS (see `elfThemeToCss()`) is yours to add to `css`; the module only registers the name.
   */
  themes?: Array<ElfTheme | (string & {})>
  /**
   * Where the visitor's choice is remembered: `'cookie'` (default; the server reads it, so the first HTML already has the
   * right theme), `'localStorage'` (applied by a small inline script before the first paint) or `false`.
   */
  persist: ElfThemePersist
  /**
   * Language of the built-in component texts (`'en'` or `'tr'`). Defaults to `'en'`. Wrap a part of the app in
   * `<ElfConfigProvider locale="...">` to override it there, or pass a custom locale from `defineElfLocale()` to the provider.
   */
  locale?: string
}

export default defineNuxtModule<ModuleOptions>({
  meta: {
    name: '@xouyi/elfui',
    configKey: 'elfui',
    compatibility: { nuxt: '>=4.0.0' },
  },
  defaults: {
    theme: 'elf',
    persist: 'cookie',
  },
  setup(options, nuxt) {
    const { resolve } = createResolver(import.meta.url)

    // Source-distributed package: let Vite/Nitro compile the .vue and .ts files.
    nuxt.options.build.transpile.push('@xouyi/elfui')

    addComponentsDir({
      path: resolve('../components'),
      prefix: 'Elf',
      pathPrefix: false,
      extensions: ['vue'],
      // Docs examples and internal parts live next to each component but are not part of the public API.
      ignore: ['**/examples/**', ...elfInternalComponents.map(name => `**/${name}.vue`)],
      global: false,
    })

    // Composables are auto-imported like the components.
    addImports([
      { name: 'useElfTheme', from: resolve('../composables/use-elf-theme') },
      { name: 'elfThemeBootScript', from: resolve('../composables/use-elf-theme') },
      { name: 'isElfTheme', from: resolve('../lib/themes') },
      { name: 'toast', from: resolve('../components/toast/use-toast') },
      { name: 'useToast', from: resolve('../components/toast/use-toast') },
      { name: 'useElfLocale', from: resolve('../composables/use-elf-locale') },
      { name: 'defineElfLocale', from: resolve('../composables/use-elf-locale') },
      { name: 'useElfConfig', from: resolve('../composables/use-elf-config') },
    ])

    // Theme tokens are plain CSS variables; Tailwind mappings live in styles.css,
    // which the app imports after `@import "tailwindcss"`.
    const themes = new Set<string>([options.theme, ...(options.themes ?? [])])
    for (const theme of themes) {
      if (isElfTheme(theme)) nuxt.options.css.push(resolve(`../themes/${theme}.css`))
    }

    // The themes useElfTheme() accepts: the bundled ones, in the order given (the default first unless `themes` lists it).
    const names = options.themes?.includes(options.theme) ? [...options.themes] : [...themes]
    const storageKey = 'elfui-theme'
    nuxt.options.runtimeConfig.public.elfui = { themes: names, defaultTheme: options.theme, persist: options.persist, storageKey, locale: options.locale ?? 'en' }
    addPlugin({ src: resolve('./runtime/plugin') })

    // Prerendered pages cannot read the cookie on the server, so a tiny inline script applies the stored choice before the first paint.
    if (options.persist) {
      nuxt.options.app.head.script = [
        ...(nuxt.options.app.head.script ?? []),
        { innerHTML: elfThemeBootScript({ storage: options.persist, storageKey, themes: names }), tagPosition: 'head' },
      ]
    }

    nuxt.options.app.head.htmlAttrs = {
      ...nuxt.options.app.head.htmlAttrs,
      'data-theme': options.theme,
    }
  },
})
