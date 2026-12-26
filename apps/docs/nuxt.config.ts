import { existsSync, readdirSync } from 'node:fs'
import { dirname, join } from 'node:path'
import { fileURLToPath } from 'node:url'
import tailwindcss from '@tailwindcss/vite'
import { applyPlaceholders, site } from './lib/site'

const here = dirname(fileURLToPath(import.meta.url))
const root = join(here, '..', '..')

// One isolated route per example (src/components/<dir>/examples/<File>.vue) for the visual regression tests.
const exampleRoutes = readdirSync(join(root, 'src/components'), { withFileTypes: true })
  .filter(d => d.isDirectory() && existsSync(join(root, 'src/components', d.name, 'examples')))
  .flatMap(d => readdirSync(join(root, 'src/components', d.name, 'examples'))
    .filter(f => f.endsWith('.vue'))
    .map(f => `/__examples/${d.name}/${f.replace('.vue', '').replace(/([a-z0-9])([A-Z])/g, '$1-$2').toLowerCase()}`))

// GitHub Pages serves the site under /elfUI/. `nuxt dev` uses '/'; override with DOCS_BASE_URL.
const baseURL = process.env.DOCS_BASE_URL ?? (process.env.NODE_ENV === 'development' ? '/' : '/elfUI/')

export default defineNuxtConfig({
  compatibilityDate: '2026-11-01',
  modules: ['@xouyi/elfui/nuxt', '@nuxt/content'],
  css: ['~/assets/css/main.css'],
  // The docs dogfood ElfUI: every theme are bundled so the switcher and the per-example previews can use either.
  // The site is prerendered, so the choice is kept in localStorage and applied by the module's inline script before first paint.
  elfui: { theme: 'elf', themes: ['elf', 'nova', 'woodelf', 'darkelf', 'seaelf', 'moonelf', 'sunelf', 'snowelf', 'vampirelf', 'highelf', 'forestelf', 'bloomelf', 'scrollelf'], persist: 'localStorage' },
  vite: {
    plugins: [tailwindcss()],
    resolve: {
      // Examples import from '@xouyi/elfui' (what a consumer writes); resolve it to the live sources.
      alias: [{ find: /^@xouyi\/elfui$/, replacement: join(root, 'src/index.ts') }],
    },
    server: { fs: { allow: [root] } },
  },
  alias: { 'elfui-examples': join(root, 'src/components') },
  content: {
    // `bun:sqlite` is built into Bun, so no native SQLite module has to be installed.
    experimental: { sqliteConnector: 'bun' },
    build: {
      markdown: {
        toc: { depth: 3, searchDepth: 3 },
        highlight: { theme: { default: 'github-dark-default', woodelf: 'github-light-default' }, langs: ['vue', 'ts', 'css', 'bash', 'json', 'html', 'md', 'yaml', 'diff'] },
      },
    },
  },
  // name, version, repo, site and registry URLs come from package.json (apps/docs/lib/site.ts); read them with `useSite()`.
  appConfig: { site },
  // Only the sitemap server route reads this (Nitro has no app config).
  runtimeConfig: { public: { site: site.site } },
  hooks: {
    // Fill {{pkg}}, {{version}}, {{repo}}, {{site}}, {{registry}}, ... in raw Markdown, fenced code blocks included, so Shiki
    // highlights the real values. CHANGELOG, CONTRIBUTING and ROADMAP are history/meta pages and stay verbatim.
    'content:file:beforeParse': (ctx: { file: { id?: string, path?: string, body?: string } }) => {
      const id = `${ctx.file.id ?? ctx.file.path ?? ''}`
      if (!/\.md$/.test(id) || typeof ctx.file.body !== 'string') return
      if (/3\.resources\/[234]\./.test(id)) return
      ctx.file.body = applyPlaceholders(ctx.file.body)
        // The Vue grammar only highlights markup inside <template>; a bare template fragment fenced as `vue` loses its colours
        // after the first tag, so highlight those fragments with the HTML grammar instead.
        .replace(/^```vue[^\S\n]*\n(?!<(?:script|template|style)\b)/gm, '```html\n')
    },
  },
  app: {
    baseURL,
    head: {
      htmlAttrs: { lang: 'en' },
      // Icon set from brand/symbol (see brand/README.md).
      link: [
        { rel: 'icon', href: `${baseURL}favicon.ico`, sizes: '48x48' },
        { rel: 'icon', type: 'image/svg+xml', href: `${baseURL}favicon.svg` },
        { rel: 'apple-touch-icon', href: `${baseURL}apple-touch-icon.png` },
        { rel: 'manifest', href: `${baseURL}site.webmanifest` },
      ],
      meta: [
        { name: 'theme-color', content: '#000000' },
        { name: 'color-scheme', content: 'light dark' },
      ],
    },
  },
  nitro: {
    prerender: { crawlLinks: true, routes: ['/', '/docs', '/studio', '/sitemap.xml', '/search.json', '/404.html', ...exampleRoutes], failOnError: true },
  },
  experimental: { payloadExtraction: true },
  telemetry: false,
})
