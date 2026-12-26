# ElfUI Roadmap

This is the roadmap of ElfUI, a Vue 3 and Nuxt 4 component library. It records what has shipped and what is planned next, and it is the working document for contributors: planned entries name the primitive they build on, how they are made accessible and what they depend on.

Status legend: **shipped (vX.Y.Z)** (released in that version), **shipped (unreleased, vX.Y)** (merged, not yet released), **planned** (not started). Complexity: **S** (about a day, single file), **M** (a few days, several parts or non-trivial behaviour), **L** (a week or more, composed behaviour or third-party dependency).

## Contents

- [Where we are](#where-we-are)
- [Principles](#principles)
- [Shipped milestones](#shipped-milestones)
- [1.x: distinctive and honest](#1x-distinctive-and-honest)
- [Ideas, not scheduled](#ideas-not-scheduled)
- [Explicitly out of scope](#explicitly-out-of-scope)
- [Definition of Done](#definition-of-done-per-component)
- [Release rules](#release-rules)
- [Sources surveyed](#sources-surveyed)

## Where we are

Current release: **1.8.0**. 88 components, thirteen themes (`elf`, `nova`, `woodelf`, `darkelf`, `highelf`, `moonelf`, `seaelf`, `snowelf`, `sunelf`, `vampirelf`, `forestelf`, `bloomelf`, `scrollelf`), the Nuxt module, the shadcn-vue registry, the `elfui` CLI and `llms.txt`. Built on Reka UI 2.11, class-variance-authority, tailwind-merge and Tailwind CSS v4. `elf` is black with violet accents and `nova` is a sharp black-and-gold theme with 0px radius.

Reka UI 2.11 (the version in this repo) already ships primitives for almost everything below: Accordion, AlertDialog, AspectRatio, Autocomplete, Avatar, Calendar, Checkbox, Collapsible, Combobox, ContextMenu, DatePicker, DateRangePicker, Dialog, Drawer, DropdownMenu, Editable, Field, Form, HoverCard, Label, Listbox, Menubar, NavigationMenu, NumberField, Pagination, PinInput, Popover, Progress, RadioGroup, RangeCalendar, Rating, ScrollArea, Select, Separator, Slider, Splitter, Stepper, Switch, Tabs, TagsInput, TimeField, Toast, Toggle, ToggleGroup, Toolbar, Tooltip, Tree and VisuallyHidden. What it does not provide, and ElfUI must compose itself, is Table, Data Table, Sidebar, Breadcrumb, Command (partly), Chart, Code Block, Skeleton, Spinner, Alert, Empty, Kbd, Input Group, File Upload and the toast queue.

ElfUI covers the shadcn-vue catalogue, with naming differences (Resizable is `ElfSplitter`; Sonner is replaced by `ElfToaster`), plus the Reka primitives we consider useful.

## Principles

1. **Accessibility is a release gate, not a goal.** Every component follows the matching [WAI-ARIA Authoring Practices](https://www.w3.org/WAI/ARIA/apg/patterns/) pattern, is fully keyboard operable, has visible focus in every theme, respects `prefers-reduced-motion`, and reaches WCAG 2.2 AA contrast. axe-core must report zero violations for every example in every theme. A component with a documented keyboard table that is not tested is not done.
2. **Reka first.** If Reka UI has a primitive, build on it. Do not reimplement focus management, typeahead, dismissal, collision handling or ARIA wiring. If Reka has no primitive, compose from native elements and `Primitive`, and say so in the docs page.
3. **API conventions.** Every component: `data-slot` on every part, `data-variant`/`data-size` where applicable, `class` merged with `cn()` last, `asChild`/`as` where it renders an element, `v-model` (and `v-model:open`) for state with an uncontrolled default, a `<Name>Props` type exported from the component's `index.ts`, variants through `cva` and exported as `<name>Variants`, sub-parts named `<Parent><Part>`, relative imports inside `src` (the registry sync rewrites them to aliases). No component reaches for a global, a router or Nuxt auto-imports.
4. **Tokens, not values.** Components use only semantic CSS variables (`--background`, `--foreground`, `--primary`, `--ring`, `--radius` and the additions listed in v0.9). No hard-coded colours or radii. A new theme needs only token values; the `nova` theme must keep working with `--radius: 0`. `elf` and `nova` are dark, `woodelf` is light: components must never assume a dark background.
5. **One source of truth.** A component's props, emits and slots are read from its source by the docs build; examples are single-file components under `src/components/<name>/examples/` and feed docs previews, unit tests, a11y tests and visual baselines. Nothing is described twice.
6. **Small, copyable, owned.** The package ships source (`@xouyi/elfui`) and a shadcn-vue registry. Avoid runtime dependencies beyond Reka UI, cva, tailwind-merge and `@vueuse/core` where justified. Heavy features (Chart, Code Block, Carousel, Markdown) use optional peer dependencies and lazy loading.
7. **Frozen public API after 1.0.** Props, slots, emitted events, `data-slot` names and token names are public API. Breaking changes are announced in the changelog one minor release ahead and land only in a major.
8. **Testing requirement.** Each component has unit tests for variant and logic, browser tests (axe in every theme, keyboard and focus behaviour), and visual baselines for its default examples at 1280px and 360px. See the Definition of Done.
9. **Docs requirement.** A component without a docs page, live examples, generated API tables, an accessibility section (keyboard table plus ARIA roles) and a theming section is not released.
10. **Right-to-left and locale.** Components must not assume left-to-right or English. Date, number and list components take a `locale` and are tested with a non-English locale (`tr-TR`). Strings inside components (such as "Close") are props or slots with English defaults.

## Shipped milestones

Everything from v0.3 to v1.0 is released. The detail (purpose, props, accessibility notes) lives in the docs pages and in [CHANGELOG.md](./CHANGELOG.md).

| Milestone | Theme | Shipped |
| :--- | :--- | :--- |
| v0.3 | Form and feedback foundations | VisuallyHidden, Label, Field, Textarea, Checkbox, RadioGroup, Switch, Select, Separator, Spinner, Skeleton, Alert, Progress, Avatar, GradientText, Kbd, `useElfTheme`, ThemeSwitcher |
| v0.4 | Overlays and disclosure | Tooltip, Popover, HoverCard, DropdownMenu, ContextMenu, AlertDialog, Sheet, Toaster and `useToast`, Collapsible, Accordion, ScrollArea |
| v0.5 | Navigation and data display | Breadcrumb, Pagination, ToggleGroup and Toggle, Table, DataTable, Empty, StatCard, AspectRatio, Sidebar, NavigationMenu, Stepper, Menubar |
| v0.6 | Glass option and Slider | Glass material option, Slider |
| v0.7 | Advanced inputs and i18n | Combobox, Autocomplete, NumberField, PinInput, TagsInput, Calendar, DatePicker, FileUpload, Command, InputGroup |
| v0.8 | Rich display | CodeBlock, Timeline, Chart, Tree, Splitter, Rating, Carousel, Markdown |
| v0.9 | Layout and utilities | ConfigProvider, Portal config, layout recipes (a decision, not components), theme utilities |
| v1.0 | Stabilisation | No new components: API freeze, accessibility, versioning and upgrade guides |

## 1.x: distinctive and honest

With the shadcn-vue catalogue covered, the 1.x line stops adding the components every library has and focuses on two
things: making it hard to build generic, AI-looking screens with ElfUI, and adding components that serve real, specific
work that the big libraries leave out. All 1.x releases are minor releases: additive, no breaking changes (see
[Versioning](https://xouyi.github.io/elfUI/docs/resources/versioning)).

### Direction

The guide [Designing without AI slop](https://xouyi.github.io/elfUI/docs/resources/anti-slop), the agent skill
`skills/elfui/SKILL.md` and the anti-slop rules in `llms.txt` are the reference. Every 1.x entry is checked against them:

1. **Purpose over decoration.** Expressive features (glow, gradients, motion) stay opt-in props with documented dose
   limits. Glass is ElfUI's material, used as the floating layer over real content. No component exists only to decorate.
2. **Honest data.** Components that show figures make it easy to say where a value comes from and when, and hard to show an
   invented trend.
3. **A theme is a direction.** Themes differ in shape language and motif, not only in colour, and each theme documents what
   it is for.
4. **Niche but real.** A new component must name the work it serves (a volunteer counting at an event, an editor reviewing a change, an
   engineer reading a sensor), with at least one concrete real-world use. "Looks cool in a demo" is not a
   use.
5. **Calm by default.** New components animate state changes only. Nothing loops forever, and every animation has a
   reduced-motion path.

### Releases at a glance

| Release | Theme | Components | Other work |
| :--- | :--- | :--- | :--- |
| v1.1 | Honest by default (shipped in 1.1.0) | Datum, Meter, Bullet Chart, Sparkline, Status Glyph | Anti-slop guide, agent skill and llms rules; docs site and Examples cleaned against the guide; `elfui design` writes a `DESIGN.md`; StatCard `placeholder`; Gradient Text `animate="once"` |
| v1.2 | Editorial and quiet controls (shipped in 1.2.0) | Sidenote, Footnote and References, Diff, Annotated Image, Print Page, Link | Quiet input and button variants (underline, soft, subtle, morph); clickability rules in the anti-slop guide; row-link pattern |
| v1.3 | Motion, type and resilience (shipped in 1.3.0) | none new | Motion tokens and rules, theme font tokens and a Typography page, tabular figures, a stress-test suite, `elfui design --add-correction` |
| v1.4 | Theme generator and Studio (shipped in 1.4.0) | none new | `generateElfTheme` with eight design directions and anti-slop rules; palette import (Coolors, Color Hunt, Lospec, Sanzo Wada); the Theme Studio page with an in-page editor |
| v1.5 | Field tools (shipped in 1.5.0) | Tally, Hold Button, Bracket, Rank List, Event Timeline, Unit Input, Logbook | Large touch targets on coarse pointers |
| v1.6 | Shape language and tooling (shipped in 1.6.0) | none new | Theme signature tokens (corner cut, rules, focus style); `elfui audit` slop linter; exported theme metadata; second neutral surface token (`sidebar`/panel) |
| v1.7 | Shape language, finished (shipped in 1.7.0) | none new | Shape tokens on every surface and field; shape in the generator and Studio; `elfui audit` parser and `--fix`; Native Select `glass` and `multiple`; Firefox and WebKit smoke tests |
| v1.8 | Three more themes (shipped in 1.8.0) | none new | `forestelf`, `bloomelf` and `scrollelf`; neutral black `vampirelf` surfaces; plain bar focus on text fields; no doubled focus indicator under an app-wide outline |

### v1.1 to v1.5 (shipped)

**v1.1, Honest by default (1.1.0).** The anti-slop guide, the agent skill and the llms rules; the docs site and Examples cleaned against the guide; `elfui design` writes a `DESIGN.md`; Stat Card `placeholder`; Gradient Text `animate="once"`. New components: Datum (a value with its source and time), Meter, Bullet Chart, Sparkline and Status Glyph.

**v1.2, Editorial and quiet controls (1.2.0).** Sidenote, Footnote and References, Diff, Annotated Image, Print Page and Link. Quiet, additive variants for Input, Textarea, Select, Input Group and Button (underline, soft, subtle, morph), a row-link pattern for tables, and a "make clickable things look clickable" section in the guide.

**v1.3, Motion, type and resilience (1.3.0).** No new components. Easing and duration tokens with every animation audited, per-theme font tokens and a Typography page, tabular figures, a stress-test suite with worst-case content, and `elfui design --add-correction`.

**v1.4, Theme generator and Studio (1.4.0).** `generateElfTheme` with eight design directions that checks every result against WCAG 2.2 AA, palette import (Coolors, Color Hunt, Lospec, Sanzo Wada) and the Theme Studio page.

**v1.5, Field tools (1.5.0).** Tally, Hold Button, Bracket, Rank List, Event Timeline, Unit Input and Logbook, plus large touch targets on coarse pointers.

### v1.6: Shape language and tooling

- **Theme signature tokens** (shipped). `--elf-corner` (`round`, `cut`, `square`) adds a cut corner taken from the notch in the logo as
  an opt-in shape for Card, Button and Badge; `--elf-rule` sets the hairline style of separators; `--elf-focus-style` lets
  a theme choose an offset ring or an inset bar. Each theme declares its motif so themes differ in shape, not only in hue.
- **`elfui audit`** (shipped). A CLI that scans `.vue` files for slop tells and prints a PASS/FAIL report: glass on glass and glow counts per
  file, looping Gradient Text, hard-coded colours and `dark:` variants, emoji in templates, stock AI icons, fake-person
  placeholders, stat cards with a `trend` but no `hint`. Runs in CI with `--strict`.
- **Theme metadata** (shipped). `themeMeta` exports each theme's character, intended use and default dials for tools and agents.
- **Second neutral surface** (shipped). A `panel` surface token per theme (slightly cooler or warmer than the content background) so app shells get a tinted rail or toolbar without hard-coded colours. A new token, so it ships with the other signature tokens.

### Deliberately not building

These are slop magnets with no real job, so ElfUI will not ship them as components: animated gradient borders, particle or
aurora backgrounds, a fake terminal window, a "trusted by" logo marquee, a testimonial carousel, a three-tier pricing table
with a "Most popular" badge, typewriter headline effects.

## Ideas, not scheduled

Nothing here is planned; each needs a second real use before it is built.

- **Lightbox.** A small, generic image viewer with the same focus handling as Dialog, possibly as an optional registry item.
- **Camera capture.** Photo capture from the device camera; depends on browser APIs and device quirks, so a copy-in registry item rather than part of the package entry.
- **Quiz runner.** Stepper and answer controls for question flows; the question model and scoring stay in the app.

## Explicitly out of scope

- **Automatic light/dark switching.** `woodelf` is a light theme chosen with `data-theme`; there is no `prefers-color-scheme` switch.
- **Layout components** (`Container`, `Stack`, `Grid`): documented as Tailwind recipes (v0.9).
- **Rich text and Markdown editors**: render-only `ElfMarkdown`; editing stays in apps.
- **Icon set**: ElfUI is icon-agnostic. Components take icons by slot; docs examples use `lucide-vue-next` or `@nuxt/icon`.
- **Form validation library**: `ElfField` shows errors and wires ARIA; examples document integration with VeeValidate and Zod but ElfUI does not depend on them. Reka's `Form`/`Field` primitives may be reconsidered at v1.0.
- **Data fetching, state management, i18n runtime.**
- **Color picker** (Reka ships `ColorArea`, `ColorField` and friends): no current use; reconsider on demand.
- **Toolbar, Editable, Tree-based file manager** primitives beyond the entries above: added only when a screen needs them.

## Definition of Done (per component)

Copy this checklist into the pull request. All boxes are required unless marked N/A with a reason.

- [ ] **Source.** `src/components/<name>/` with one `.vue` file per part, `index.ts` exporting the parts, `<Name>Props` types and `<name>Variants`, wired into `src/index.ts`. Uses semantic tokens only; works in `elf` and `nova` themes and at `--radius: 0`.
- [ ] **Types.** Strict TypeScript, no `any`, no unexported prop types; `bun run typecheck` and `bun run lint` pass.
- [ ] **Examples.** `src/components/<name>/examples/*.vue`: at least `Default`, every variant, every size, `Disabled`, and one realistic composition. Examples are the single source for docs, tests and visual baselines.
- [ ] **Docs page.** `apps/docs/content/docs/2.components/NN.<name>.md` (next free number) with Installation (package and registry command), Usage, Examples via `<ComponentPreview>`, generated API reference (props, emits, slots), Accessibility (keyboard table and ARIA roles, with APG link), Theming (tokens used).
- [ ] **Unit test.** Vitest (happy-dom): variant classes, `v-model`, `asChild`, props passthrough, edge cases.
- [ ] **Browser a11y test.** Vitest browser mode: every example mounted in every theme, axe-core with zero violations; interaction tests for focus management, Escape, arrow-key behaviour, focus return and typeahead where the pattern defines them.
- [ ] **Visual baselines.** Default examples captured by Playwright at 1280px and 360px in every theme, generated in the Playwright Docker image through the baselines workflow; PNG diff reviewed in the pull request.
- [ ] **Registry item.** `registry.json` and `registry/r/<name>.json` regenerated (`bun run registry:build`), `registryDependencies` correct, installs into a clean project.
- [ ] **llms entry.** `llms.txt` and `llms-full.txt` regenerated and `bun run llms:check` passes.
- [ ] **Changelog.** One line under `Unreleased` in `CHANGELOG.md`; this roadmap entry status changed to **done** with the release version.
- [ ] **Gate.** `bun run check` is green locally and CI (Check, Visual regression, Build example) is green.

## Release rules

- Each milestone ships as one minor release when all of its components meet the Definition of Done; partial milestones may ship as patch releases of finished components.
- Order within a milestone may change when a consumer is blocked, but dependencies always come first (for example `ElfLabel` before `ElfField`).
- **v1.0 status (1.0.0):** shipped as a library-only release: v0.3 to v0.9 shipped, the API freeze review done and applied, the Accessibility, Versioning, Upgrading to 1.0 and Migrating from hand-rolled components pages written. Still open and tracked for 1.x: the manual screen-reader pass (the checklist is on the Accessibility page) and validating ElfUI 1.x in production apps.
- **v1.0 criteria:** all of v0.3 to v0.9 shipped; the API freeze review done; a manual screen-reader pass (NVDA with Firefox, VoiceOver with Safari) on Dialog, Select, Combobox, Dropdown Menu, Data Table and Date Picker; ElfUI running in production apps; a migration guide from hand-rolled components; docs complete, including Testing and Contributing.

## Sources surveyed

- shadcn-vue component catalogue (accordion to tooltip, plus blocks and charts, sidebar, sonner, data table): <https://www.shadcn-vue.com/docs/components>
- Reka UI primitives list (and the 2.11 package installed in this repo): <https://reka-ui.com/docs/components/accordion>
- Nuxt UI v4 components (UApp, UDashboard*, UTable, UCommandPalette, UStepper, UTimeline, UFileUpload, UChip and others): <https://ui.nuxt.com/docs/components>
- Radix Themes components: <https://www.radix-ui.com/themes/docs/components/overview>
- WAI-ARIA Authoring Practices Guide patterns: <https://www.w3.org/WAI/ARIA/apg/patterns/>
- Impeccable (Apache 2.0), the source of the page-mode idea (Operate, Read, Persuade) in the anti-slop guide: <https://github.com/pbakaus/impeccable>

Note: the shadcn-vue, Nuxt UI and Radix lists were compared from memory of their documented catalogues at the time of writing and the Reka list was verified against the installed package; re-verify the external catalogues when starting each milestone.
