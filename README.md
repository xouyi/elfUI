<h1>
  <picture>
    <source media="(prefers-color-scheme: dark)" srcset="brand/color/elfui-horizontal-color-dark-1200.png">
    <img src="brand/color/elfui-horizontal-color-light-1200.png" alt="ElfUI" width="320">
  </picture>
</h1>

[![CI](https://github.com/xouyi/elfUI/actions/workflows/ci.yml/badge.svg)](https://github.com/xouyi/elfUI/actions/workflows/ci.yml)
[![Docs](https://github.com/xouyi/elfUI/actions/workflows/pages.yml/badge.svg)](https://xouyi.github.io/elfUI/)

**[Documentation](https://xouyi.github.io/elfUI/)** · **[llms.txt](https://xouyi.github.io/elfUI/llms.txt)** (for AI assistants, [full version](https://xouyi.github.io/elfUI/llms-full.txt)) · **[Example app](examples/nuxt-demo)**

ElfUI is a themeable design system for Vue 3 and Nuxt 4. Components are built on
[Reka UI](https://reka-ui.com) primitives with shadcn-vue style structure (CVA variants, `cn()`,
CSS-variable theming) and styled with Tailwind CSS v4.

- Components: Button, Input, Textarea, Label, Field, Checkbox, Radio Group, Switch, Select, Badge, Alert, Progress, Avatar, Card, Skeleton, Spinner, Separator, Kbd, Visually Hidden, Tabs, Dialog, Alert Dialog, Sheet, Tooltip, Popover, Hover Card, Dropdown Menu, Context Menu, Scroll Area, Toaster (`useToast`), Collapsible, Accordion, Breadcrumb, Pagination, Toggle, Toggle Group, Aspect Ratio, Table, Empty, Stat Card, Sidebar, Navigation Menu, Menubar, Stepper, Data Table, Theme Switcher, Slider, Combobox, Command, Calendar, Date Picker, Number Field, Tags Input, Pin Input, Input Group, Config Provider, Chart, Code Block, Markdown, Tree, Splitter, Rating, Timeline, Carousel, File Upload, Autocomplete, Gradient Text, Datum, Meter, Status Glyph, Bullet Chart, Sparkline, Link, Sidenote, Footnote and References, Diff, Annotated Image, Print Page, Image Compare, Tally, Hold Button, Unit Input, Rank List, Bracket, Event Timeline and Logbook (all prefixed `Elf` in Vue, for example `<ElfButton>`)
- Themes: `elf` (pure black with violet accents, rounded, default), `nova` (gold on obsidian, sharp corners) `woodelf` (light: green on white), `darkelf` (monochrome: white on pure black, shadcn-style), `seaelf` (light: sea blue on white), `moonelf` (moonlit blue on black), `sunelf` (light: sun orange and gold), `snowelf` (light: icy blue on snow white), `vampirelf` (blood red on black) and `highelf` (a playful colour mix)
- Glass: a `glass` prop gives cards, buttons, badges, alerts, overlays, menus, tabs, fields, toasts, the sidebar, the slider and more a frosted-glass surface, tuned per theme and falling back to the solid surface when transparency is reduced or unsupported
- Languages: built-in English and Turkish texts (`<ElfConfigProvider locale="tr">` or `elfui: { locale: 'tr' }` in Nuxt), plus `defineElfLocale()` for any other language
- Themes of your own: `defineElfTheme()` / `checkElfTheme()` and the interactive [Create a theme](https://xouyi.github.io/elfUI/docs/getting-started/create-a-theme) builder
- Distribution: the npm package [`@xouyi/elfui`](https://www.npmjs.com/package/@xouyi/elfui) (with its own CLI), plus a registry for copying components into your project
- Docs: a Nuxt Content site built with ElfUI itself, published at https://xouyi.github.io/elfUI/ (`bun run docs:dev` locally)
- AI assistants: `llms.txt` and `llms-full.txt`, generated from the sources (`bun run llms`)
- Example: [`examples/nuxt-demo`](examples/nuxt-demo) consumes ElfUI like a real project

ElfUI ships Vue SFC sources. The Vue compiler needs `typescript` in your project to resolve the Reka UI prop types inside those sources, so install it as a dev dependency. Use **TypeScript 5 or 6** (`typescript@5`): TypeScript 7 is the native port and no longer exposes the JavaScript API that the Vue compiler uses.

Requirements: Bun, Nuxt 4 (or Vue 3 + Vite), Tailwind CSS v4 with `@tailwindcss/vite`.

## Quick start

```bash
bunx @xouyi/elfui@latest init            # Nuxt 4 or Vite + Vue: installs deps, patches config and CSS (safe to re-run)
bunx @xouyi/elfui add button dialog      # optional: copy components into your project instead of importing them
```

`init` detects your framework and package manager, installs `@xouyi/elfui`, `tailwindcss`, `@tailwindcss/vite` and `typescript@5` when missing, and refuses to touch a config it does not recognize (it prints the manual steps). See [the CLI docs](https://xouyi.github.io/elfUI/docs/getting-started/cli).

## Install in a Nuxt 4 app (by hand)

```bash
bun add @xouyi/elfui tailwindcss @tailwindcss/vite
bun add -d typescript@5
```

`nuxt.config.ts`:

```ts
import tailwindcss from '@tailwindcss/vite'

export default defineNuxtConfig({
  modules: ['@xouyi/elfui/nuxt'],
  css: ['~/assets/css/main.css'],
  elfui: { theme: 'nova' }, // the config key stays `elfui`; any theme name; optional: themes: ['elf'] to bundle extra themes
  vite: { plugins: [tailwindcss()] },
})
```

`app/assets/css/main.css`:

```css
@import 'tailwindcss';
@import '@xouyi/elfui/styles.css';
```

Use the components (auto-imported with the `Elf` prefix):

```vue
<ElfCard>
  <ElfCardHeader><ElfCardTitle>Hello</ElfCardTitle></ElfCardHeader>
  <ElfCardContent><ElfButton>Save</ElfButton></ElfCardContent>
</ElfCard>
```

`@xouyi/elfui/styles.css` maps ElfUI tokens to Tailwind colors and radii and tells Tailwind to scan the
ElfUI component sources. The Nuxt module adds the theme token CSS and sets `data-theme` on `<html>`.

### Without Nuxt

```ts
import { ElfButton } from '@xouyi/elfui'
```

```css
@import 'tailwindcss';
@import '@xouyi/elfui/styles.css';
@import '@xouyi/elfui/themes/elf.css';
```

Set `<html data-theme="elf">` (or any other theme name).

### Install from GitHub (advanced)

An unreleased tag or commit can be installed with `bun add github:xouyi/elfUI#<tag-or-sha>`. The package name is still `@xouyi/elfui`.

## Theming

Each theme is one CSS file in `src/themes/` that defines `--elf-*` tokens under `[data-theme='<name>']`:
`background`, `foreground`, `card`, `popover`, `primary`, `secondary`, `muted`, `accent`, `destructive`,
`success`, `warning` (each with a `-foreground`), `destructive-text`, `success-text`, `warning-text` (readable status text), `border`, `input`, `ring`, `radius`, `radius-pill`.
Switch at runtime in one line: in Nuxt list the themes in the module options (`elfui: { theme: 'elf', themes: ['nova', 'woodelf'] }`, cookie persistence and SSR included), in Vite add `app.use(createElfTheme({ themes: [...] }))`, then call `useElfTheme()` with no arguments (`theme`, `setTheme`, `cycle`, `toggle`). Tokens can also be scoped to any
element: `<div data-theme="elf">`.

`bun run contrast` checks WCAG AA (4.5:1 text pairs, 3:1 for input border and focus ring) for every theme.

## Registry (copy a component into your project)

```bash
bunx @xouyi/elfui add button dialog
```

The CLI copies the sources, rewrites imports to your aliases and installs dependencies; it never overwrites your files without `--overwrite`. The registry is also a standard shadcn-vue registry. Register the namespace in `components.json`:

```json
{ "registries": { "@elf": "https://xouyi.github.io/elfUI/r/{name}.json" } }
```

```bash
bunx shadcn-vue@latest add @elf/button @elf/dialog @elf/elf-theme
```

The same files are also served from `https://raw.githubusercontent.com/xouyi/elfUI/main/registry/r/{name}.json` as a fallback.

Registry items rewrite imports to your aliases (`@/lib/utils`, `@/components/ui/*`). Regenerate with
`bun run registry:build`; the generated `registry/r/*.json` files are committed.

## Contributing

```bash
bun install
bun run docs:dev         # docs site with live previews on :3000
bun run check            # typecheck, lint, tests, contrast, registry, llms, docs build, playground build
```

Adding a component:

1. Create `src/components/<name>/` with the SFCs, an `index.ts` (variants, prop types), `examples/*.vue` (the live previews, docs code and test fixtures) and `<Name>.test.ts`.
2. Import siblings and utilities with relative paths (`../../lib/utils`); the registry sync rewrites them.
3. Export it with the `Elf` prefix from `src/index.ts`.
4. Add it to `scripts/sync-registry.ts` and `scripts/llms-meta.ts`, write its docs page in `apps/docs/content/docs/2.components/`, then run `bun run check`.

The full steps are in [CONTRIBUTING.md](CONTRIBUTING.md).

Node 22+ is recommended for the test tooling.

## Release flow

```bash
# 1. add a "## x.y.z" section to CHANGELOG.md and commit it
# 2. run the guarded release (quality gate → version bump → llms regeneration → commit → annotated tag)
bun run release x.y.z
# 3. push the tag: .github/workflows/release.yml publishes to npm (Trusted Publishing) and creates the GitHub Release
git push origin main --follow-tags
```

Consumers install with `bun add @xouyi/elfui` (see CONTRIBUTING.md, "Publishing to npm", for the one-time setup).

## Structure

```
src/components/<name>/   SFCs, index.ts, examples/*.vue, tests
src/themes/              one CSS file per theme
src/styles.css           Tailwind v4 token mappings and base layer
src/nuxt/module.ts       Nuxt module
apps/docs                Nuxt Content documentation site (Markdown pages in content/, built with ElfUI)
scripts/generate-llms.ts llms.txt generator (curated prose in scripts/llms-meta.ts)
examples/nuxt-demo       Nuxt 4 consumer app
cli/                     the elfui CLI (built to dist/cli.mjs)
registry.json, registry/r  shadcn-vue registry
apps/playground          Nuxt 4 integration app
```

## License

MIT
