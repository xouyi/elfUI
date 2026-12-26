# Changelog

## 1.8.0

### Added

- Themes: `forestelf` (dark, emerald on green-black), `bloomelf` (light, rose on blush white) and `scrollelf` (light, ink brown on warm paper with serif headings).

### Changed

- `vampirelf`: the background, card, panel and popover are neutral black instead of red-tinted.
- Bar focus (`--elf-focus-style: bar`) on text fields is one plain 2px edge, without the gap and the bottom bar. Buttons keep the bar.

### Fixed

- A control that draws its own focus ring no longer also shows an app-wide `:focus-visible` outline.

### Removed

- Docs: the Upgrading to 1.0 page. The breaking changes stay listed under 1.0.0 below.

## 1.7.0

Shape language, finished: the shape tokens reach every surface and field, generated themes pick a shape, `elfui audit` parses templates properly and can fix what it finds, and a Firefox and WebKit smoke test joins CI. No breaking changes.

**Heads-up for `nova` and `vampirelf`:** `square` and `cut` now also apply to dialogs, popovers, menus, alerts and fields, and they override your own `rounded-*` classes on those components, as they already did on Card and Button.

### Added

- Theme generator: results now carry `--elf-corner`, `--elf-rule` and `--elf-focus-style`, a shape character per direction, and a `Shape language:` note. Every other value for a seed is unchanged.
- Theme Studio: Corners, Rules and Focus controls in the Edit panel, and a landing page preview for the Persuade mode.
- `elfui audit` reads templates with the project's `vue/compiler-sfc` (the built-in scanner remains as a fallback), counts glow per `v-if` branch and finds glass nested through local components and their slots.
- `elfui audit --fix` (with `--dry-run`) repairs `glass-on-glass`, `gradient-text-loop` and `dark-variant`; `--json` findings gain `fixable` and `parser`.
- Add `glass`, `multiple` (array `v-model`) and `rows` to `ElfNativeSelect`, and the `NativeSelectValue` type.
- A `cross-browser` test project (Firefox and WebKit smoke tests, `bun run test:cross-browser`) and a non-blocking CI job for it.

### Changed

- `--elf-corner` now also shapes dialogs, popovers, menus, alerts, toasts, stat cards, tables, code blocks and every field and toggle. `cut` chamfers surfaces and buttons and squares small controls; `nova` and `vampirelf` look different on those components.
- `--elf-rule` now also dashes or dots the Splitter handle, Timeline connector, Tree guides, Bracket connectors, CodeBlock header, chart table rows, Logbook entries and Dialog and Sheet header and footer borders.
- `--elf-focus-style: bar` now covers NumberField, TagsInput, InputGroup, Combobox, PinInput and menu triggers.

### Fixed

- With the focus bar, an input inside `InputGroup` no longer draws a second bar inside the group.
- Cut corners, the focus bar and dashed lines stay visible in forced-colours mode.
- Without `corner-shape` (Firefox), a cut corner keeps its border along the diagonal and the focus indicator follows it instead of being clipped.

## 1.6.0

Shape language and tooling: themes now differ in shape as well as colour, `elfui audit` checks a project against the anti-slop guide, and three components complete the shadcn-vue catalogue. No breaking changes.

### Added

- New `elfui audit` command: scans `.vue` files for AI-slop tells (glass on glass, hard-coded colours, `dark:`, endless Gradient Text and more) and exits 1 in CI, with `--strict` and `--json`.
- Theme generator: optional `mode` (`operate`, `read`, `persuade`) with `elfPageModes`, also in the Theme Studio. Output without it is unchanged.
- Add `ElfButtonGroup`, `ElfButtonGroupSeparator` and `ElfButtonGroupText` (`buttonGroupVariants`): join buttons, inputs and selects, `orientation` horizontal or vertical.
- Add `ElfItem`, `ElfItemGroup`, `ElfItemMedia`, `ElfItemContent`, `ElfItemTitle`, `ElfItemDescription`, `ElfItemActions`, `ElfItemHeader`, `ElfItemFooter` and `ElfItemSeparator` (`itemVariants`, `itemMediaVariants`): list rows with `variant`, `size` and `asChild`.
- Add `ElfNativeSelect`, `ElfNativeSelectOption` and `ElfNativeSelectOptGroup` (`nativeSelectVariants`): a styled native select with `v-model`, `size`, `variant` and Field wiring.
- Theme tokens `--elf-corner` (`round`, `cut`, `square`; Card, Button, Badge), `--elf-rule` (`solid`, `dashed`, `dotted`) and `--elf-focus-style` (`ring`, `bar`). `vampirelf` cuts its corners; `darkelf`, `seaelf`, `moonelf` and `vampirelf` use the focus bar; several themes use dashed or dotted rules. `elf` keeps round, solid and ring. `nova` declares `square`, so its cards lose their last 4px of radius.
- App-shell surface tokens `--elf-panel` and `--elf-panel-foreground` (`bg-panel`); `ElfSidebar` uses them.
- `--elf-leading-body`: prose on the dark themes, `elf` included, is set at 1.75 instead of 1.7.
- `themeMeta` export: scheme, character, intended use and shape dials of each theme.

### Clean-up

ElfUI is a general-purpose library, and its examples, docs and roadmap now read that way. No API changes.

### Changed

- Examples, docs snippets, the Theme Studio preview scenes and the demo app use everyday sample content (a bakery, a bike shop, a library, a hiking club) instead of one robotics team's data.
- `llms-full.txt` no longer carries team-specific rules for the `nova` theme; the theme itself is unchanged.
- `elfui design` help text uses a general example product.
- `examples/nuxt-demo` installs `@xouyi/elfui` `^1.4.1` instead of `^0.6.0`.

### Removed

- Docs page "Migrating from Novatron components".
- Unused `package.json` scripts `test:visual:update` and `example:build`, an unused CLI helper and a CI artifact nothing downloaded.

### Docs

- Roadmap cut from about 1200 lines to 170: shipped milestones are a table that points to this changelog, and the plan is v1.6.
- Contributing and README: release steps match the release workflow.

## 1.5.0

Field tools: seven components for work done standing up, on a phone or with one hand. No breaking changes.

### Added

- `ElfTally`: a counter with large buttons (44, 56 or 64px), press-and-hold repeat, spinbutton keys, a polite announcement of each change, optional haptic feedback and an undo history.
- `ElfHoldButton`: press and hold to confirm a risky action without a dialog; a ring fills while held. Space and Enter hold it too, and a second quick press confirms for people who cannot hold.
- `ElfUnitInput`: a number field with a unit menu. `v-model` stays in a base unit; switching unit converts the shown number only, formatted for the active locale, and never moves focus.
- `ElfRankList`: an ordered list the user ranks by dragging the handle, with Alt+Arrow, Alt+Home/End and move buttons as equivalents, and every move announced. No drag-and-drop dependency.
- `ElfBracket`: single and double elimination brackets as labelled lists with decorative connectors, arrow-key movement between matches, byes, honest "Not played" matches, a `match` slot and `v-model:highlight` for one participant's path.
- `ElfEventTimeline`: a time scrubber with event markers as buttons, `[` and `]` to jump between them, `zoom`, and two-way sync with a `<video>` or `<audio>` element.
- `ElfLogbook`: a feed of timestamped entries (author, time, tags) following the APG Feed pattern, grouping by day or a function, an `entry` slot, a real empty state and a composer that submits on Ctrl/Cmd+Enter.
- English and Turkish messages for all seven.

### Docs

- A page with examples for each new component.
- Roadmap: v1.5 is shipped.

## 1.4.1

Mode-aware polish: rules and defaults taken from a review of Impeccable's design skill. No breaking changes; a generator seed now gives a different theme than in 1.4.0.

### Changed

- `generateElfTheme`: the Technical direction no longer sets headings in a monospace face; it pairs a sans or condensed display face with a monospace face for code only. Fraunces and Space Grotesk are no longer picked and are listed in `elfSlopFonts`; Editorial, Nocturne and Brutalist use Literata, Libre Caslon Text and Schibsted Grotesk in their place.
- `.elf-prose`: headings use `text-wrap: balance`, paragraphs and list items use `text-wrap: pretty`.
- Base styles: `::selection` and the text caret (`caret-color` on inputs, textareas and editable content) take the theme's primary colour instead of the browser default.

### Docs

- Designing without AI slop: a "What job does the page do?" section (Operate, Read, Persuade), the rule that a theme lends only type, palette, density and one signature move on working and reading pages, at most four options at a decision point, more line height for light text on dark, and a checklist that asks for evidence plus a squint test. Mirrored in the agent skill and `llms-full.txt`. The page-mode idea is credited to Impeccable (Apache 2.0).
- Roadmap: a second neutral surface token for app shells joins v1.6.

## 1.4.0

Theme generator and Studio: random themes that follow design rules instead of looking generated. No breaking changes.

### Added

- `generateElfTheme(options)`: a seeded, rule-based theme generator. Eight design directions (`elfThemeDirections`: Editorial, Field, Technical, Humanist, Swiss, Archive, Nocturne, Brutalist) fix the font pair, radius, hue families, chroma, neutral tint, glow and glass. The primary hue never falls in the violet band (`elfSlopHues`), none of the default AI fonts (`elfSlopFonts`) is picked, status colours keep their conventional hues, and every result passes WCAG 2.2 AA. The result carries the theme, the fonts, the seed and plain-language notes on why it looks the way it does.
- `randomElfThemeSeed()`, `elfGoogleFontsUrl(fonts)` for previews, and `elfThemeFonts`, the font catalogue the generator picks from.
- Palette import: `parseElfPalette(input)` reads Coolors and Color Hunt links or any list of colours, `fetchElfPalette(input)` also resolves Lospec palette links, and `elfClassicPalettes` ships 348 combinations from Sanzo Wada's *A Dictionary of Color Combinations* (dataset by Matt DesLauriers, MIT). Pass `palette` to `generateElfTheme` to build a theme around one.

### Docs

- Theme Studio (`/studio`), a standalone page that opens in a new tab: shuffle with Space or S and walk the history with the arrow keys, keep colours, fonts or shape, choose a direction and scheme, paste a palette link, preview an app, an article and the controls, edit colours, fonts and shape in place with the contrast check live, copy a share link and download the CSS.
- Create a theme: a "Generate a theme" section for the generator and palette API.
- Roadmap: v1.4 is the theme generator; field tools move to v1.5 and shape language to v1.6.

## 1.3.0

Motion, type and resilience: an anti-AI-slop polish release. A motion system with tokens and audited component animations, font tokens per theme and a Typography page, tabular figures, a stress-test suite with the fixes it found, and `elfui design --add-correction` to record design corrections. No breaking changes.

### Added

- Motion tokens on `:root`: `--elf-ease-out`, `--elf-ease-in-out`, `--elf-ease` and `--elf-duration-instant`, `-fast`, `-base`, `-slow`, also exposed to Tailwind as `ease-elf-out`, `ease-elf-in-out` and `ease-elf`.
- Press feedback: `ElfButton` (all variants except `link` and `underline`) and `ElfToggle` / `ElfToggleGroupItem` shrink to `scale(0.97)` while pressed; none under reduced motion.
- Font tokens `--elf-font-sans`, `--elf-font-display` and `--elf-font-mono` in all ten themes (a considered pairing per theme, recommended web font first, local fallbacks after; the library downloads no fonts), exposed to Tailwind as `font-sans`, `font-display` and `font-mono`.
- `elfui design`: the generated `DESIGN.md` ends with a `## Corrections` section that explains the convention (a dated "rule — because reason" line per reviewer correction), and `elfui design --add-correction "<rule>" --reason "<why>"` appends such a line to an existing `DESIGN.md`, creating the section if it is missing.
- Browser stress tests (`tests/browser/stress.test.ts`) that mount components with worst-case content (long unbroken words, huge numbers, empty and one-row lists) at 360px and 1280px.

### Changed

- `ElfAnnotatedImage`: below the `sm` breakpoint, where no popover opens, markers no longer announce `aria-haspopup="dialog"`.
- Every component animation uses the motion tokens: enter and exit use ease-out instead of ease-in, moving parts (chevrons, sidebar width, progress and meter fill, collapsible height, `morph` radius) use ease-in-out, exits are faster than enters and nothing exceeds 300ms.
- Select, Combobox and Tooltip now scale in from 0.96 at the trigger like the other popups; a tooltip shown right after another appears instantly.
- `ElfButton` transitions a fixed list of properties instead of `transition-all`.
- `.elf-prose` headings use `--elf-font-display`.
- Tabular figures (`tabular-nums`) on pagination page numbers and status, timeline times, calendar days and the table example number cells.
- Long and huge content stays inside components (found by the new stress tests): `ElfButton` and `ElfBadge` wrap long labels instead of overflowing (Button heights are now `min-h-*`; an explicit `h-*` in `class` still wins), `ElfCard` and `ElfCardHeader`, `ElfStatCard`, `ElfMeter`, `ElfLink`, `ElfTimeline` content, `ElfTabsContent`, `ElfDialog` content, `ElfTooltip` content and the breadcrumb parts break long unbroken words, `ElfTabsList` scrolls sideways when its tabs do not fit, and the `ElfSelect` and `ElfCombobox` panels stay within the available width and wrap long options.

### Docs

- Designing without AI slop: the Motion section is now concrete rules (easing table, duration bands, exits faster than enters, scale from 0.95, origin at the trigger, transform and opacity only, no motion on high-frequency actions); the Theming page lists the motion tokens; the agent skill and `llms-full.txt` mirror the rules.
- New "Typography" page: font tokens per theme, recommended web fonts, how to load them, scale, measure and detail rules; a "Typography" section in the anti-slop guide, the agent skill and `llms-full.txt`; the numeric column pattern for Table and Data Table.
- The docs site sets its own type pairing, self-hosted.
- Anti-slop guide: "Break it before you ship it" section, the Corrections convention under "Write it down", and a checklist line; mirrored in the agent skill and `antiSlopRules`.

## 1.2.0

Editorial components for long-form reading and review, quieter input and button options, and links that always look like links. No breaking changes.

### Added

- Add `ElfImageCompare`: two images in one frame with a divider dragged left and right or up and down (`orientation`), `v-model` position, before and after slots, corner labels and an accessible slider handle; locale messages `imageCompare`, `imageCompareBefore`, `imageCompareAfter`, `imageCompareValue`.
- Add `ElfSidenote` and `ElfSidenoteRef`: a margin note beside its paragraph from the `lg` breakpoint and an inline toggle below it, with `id`, `numbered`, `marker` and `side`; the marker is a button tied to the note with `aria-describedby`.
- Add `ElfNotes`, `ElfFootnote` and `ElfReferences`: auto-numbered footnotes in document order with a references list (`doc-noteref`, `doc-endnotes`, `doc-backlink`), repeated citations with one back-link each, and focus returning to the reference.
- Add `ElfDiff` and `diffText`: a render-only word or line difference (Myers) in `inline` or `split` mode with `ins` and `del` elements, visually hidden "added" and "removed" text and +/- glyphs.
- Add locale messages `sidenote`, `footnote`, `footnoteBack`, `references`, `diff`, `diffAdded`, `diffRemoved`, `diffBefore`, `diffAfter` and `diffNoChanges` in English and Turkish.
- `ElfAnnotatedImage`: an image or inline diagram with numbered hotspot buttons positioned in percentages, arrow-key movement, a Popover for the active note, `v-model:active` and a note list that carries the notes on small screens.
- `ElfPrintPage`: an A4 or Letter page frame that looks like paper on screen and prints on the same size (`@page`, repeating `header` and `footer` slots, `pageNumbers`), scaled to fit narrow screens.
- Locale: `annotatedImageNotes`, `printPage` and `printPageOf` messages (English and Turkish).
- Add `variant` (`default`, `underline`, `soft`) to `ElfInput`, `ElfTextarea`, `ElfSelectTrigger`, `ElfInputGroup` and `ElfNumberField`: `underline` is a bottom rule with no background, radius or horizontal padding that turns `ring` and 2px thick on keyboard focus; `soft` is a borderless muted fill. The default appearance is unchanged; `glass` does not apply to `underline`.
- Add `size` (`sm`, `default`, `lg`) to `ElfInput` and the `lg` size to `ElfSelectTrigger`; export `inputVariants`, `textareaVariantClasses`, `inputGroupVariantClasses` and `numberFieldVariantClasses`.
- Add the `subtle` (tinted fill, no border) and `underline` (always underlined text button that thickens on hover) variants and the `morph` prop (pill at rest, square on hover and focus, no transition under reduced motion) to `ElfButton`.
- Add `ElfLink` (`linkVariants`): an always-underlined anchor with `inline`, `muted` and `standalone` variants, `arrow`, `as`/`as-child` for router links, and `external` (also from `target="_blank"`) that adds `rel="noopener noreferrer"`, an icon and visually hidden text.
- Add the locale message `opensInNewTab` in English and Turkish.

### Docs

- Code blocks that show a bare template fragment are highlighted with the HTML grammar, so custom tags and text inside them keep their colours.
- Table and Data Table: the "rows that open a page" pattern, with a title link, an optional clickable row and labelled icon actions (new Table example `row-links`).
- Designing without AI slop: new sections "Make clickable things look clickable" and "Quiet controls"; the agent skill and `llms-full.txt` carry the same rules.
- Examples gallery: titles that open a view are underlined, and text actions use the `underline` button variant instead of `link`.

## 1.1.0

Honest by default: components that show where a value comes from and how it compares, a guide and an agent skill for building without AI slop, and a docs site rebuilt against that guide. No breaking changes.

### Added

- Add `ElfDatum`: a value with its provenance (`source`, `asOf`, `method`, `staleAfter`, `now`, `timeZone`), a source button that opens a Popover disclosure with locale-formatted time and relative age, a visible "Stale" marker and a `detail` slot.
- Add `ElfMeter` (`meterVariants`, `resolveMeter`): `role="meter"` with `value`, `min`, `max`, `low`, `high`, `optimum` zones like the native `<meter>`, `label`, `valueText`, `showValue`, `orientation` and `size`; the zone picks the fill token and is appended to `aria-valuetext`.
- Add `ElfStatusGlyph` (`statusGlyphVariants`): `ok`, `warning`, `error`, `info`, `pending` and `unknown` states by shape, colour and text, `label`, `hideLabel`, `size`, and `live` for a single polite announcement with no looping animation; keeps its shapes in forced-colors mode.
- Add the `placeholder` and `placeholderLabel` props to `ElfStatCard`: a dashed edge, a visible "Sample" marker and a screen-reader description that mark the value as sample data.
- Add `animate="once"` to `ElfGradientText`: one shimmer pass that stops (`animate` stays `boolean | 'once'`; `true` keeps the loop, which the docs now discourage in apps).
- Add locale messages `datumSourceFor`, `datumSource`, `datumMeasured`, `datumMethod`, `datumStale`, `datumNotStated`, `meterValue`, `meterGood`, `meterCaution`, `meterCritical`, `statusOk`, `statusWarning`, `statusError`, `statusInfo`, `statusPending`, `statusUnknown`, `samplePlaceholder` and `samplePlaceholderDescription` in English and Turkish.
- `ElfBulletChart`: one measure against a target and neutral qualitative bands in plain SVG (no chart dependency), with a generated text alternative, `direction`, vertical orientation and an optional data table.
- `ElfSparkline`: a word-sized trend in plain SVG (`line`, `bar` or `win-loss`) with marked last, lowest and highest points, a generated summary sentence and an optional data table.
- CLI: `elfui design` writes a `DESIGN.md` (product, audience, theme and the three dials) from prompts or flags; it refuses to overwrite without `--force`.
- Locale: new messages for the bullet chart and sparkline sentences (English and Turkish).

### Docs

- The ElfUI archer mascot joins the docs site: waving from the landing page form, resting on the install commands, reading at the end of the docs sidebar, thinking in empty search results and sad on the 404 page. Dark themes only; assets and rules in `brand/mascot/`.
- New guide: **Designing without AI slop** (Resources). The purpose test, a design direction per theme, dose limits for glass, glow and Gradient Text, honest data, layout, motion, icons and copy, and a checklist. Adapted to ElfUI from antislop (MIT).
- New agent skill `skills/elfui/SKILL.md` (`bunx skills add xouyi/elfUI`) with the component rules and the anti-slop rules. `llms.txt` and `llms-full.txt` carry the same rules in a new "Avoiding AI slop" section.
- Roadmap: the 1.x plan (v1.1 Honest by default, v1.2 Editorial, v1.3 Field tools, v1.4 Shape language and tooling).
- Docs site checked against the anti-slop guide: the landing page drops the background grid, colour orbs, eyebrow pill, stats strip and bento grid, and shows a working form, the themes by switching the page, the accessibility checks with computed counts, the Examples list and the install commands. Glass stays on the header; the 3D elf eye is unchanged.
- Docs site chrome: no gradient title wash, gradient hairlines or hover lift; sentence-case sidebar and outline labels; the footer carries two real link groups.
- Examples: the gallery and the full-screen toolbar say the screens use sample data; trends name their period; form placeholders describe the format; chart titles state their question; filtered lists get empty states with a cause and one action; decorative orbs, gradient washes, fake logo bars and testimonials are gone.
- Admin dashboard example: rebuilt around one decision, which orders need action now; the month's figures and the charts are secondary.

## 1.0.0

Stabilisation: the public API is frozen and follows semantic versioning from here on. Names were made consistent across components before the freeze; each change below is a rename or a removal with a one-line fix.

### Breaking changes

- StatCard and TimelineMarker: `tone` is now `variant`, and `data-tone` is now `data-variant`.
- Toaster: `closeButton` is now `showCloseButton`. SplitterHandle: `withHandle` is now `showHandle`. NumberField: `hideButtons` is now `showButtons` (default `true`).
- Breadcrumb, Pagination and SimplePagination: the `ariaLabel` prop is now `label`. SimplePagination: `prevLabel` is now `previousLabel`.
- Timeline: `align="left"` is now `align="start"` (the default), and `data-align` always reflects the real value.
- TagsInput: the `invalid` event is now `reject` (same payload, same name as FileUpload).
- Pagination: `data-slot="pagination-link"` is now `pagination-page`, and its item is `pagination-page-item`.
- Package root: internal class-string exports (`menuContentClass`, `calendar*Class`, `numberFieldClass`, `tagsInputClass`, `inputGroupClass`, `treeItemClass`, `splitterHandleClass`, `timeline*Class`, `navigationMenuTriggerStyle` and others) and the context injection keys (`fieldContextKey`, `carouselContextKey`, `pinInputContextKey`, `toggleGroupKey`) are no longer exported. Use the components and `useFieldContext()`, `useCarousel()`, `usePinInputContext()` or the new `useToggleGroupContext()`.
- Locale: the unused keys `previousPage`, `nextPage`, `previousYear`, `nextYear`, `today`, `expand` and `collapse` are removed from `ElfMessages`.
- Nuxt module: the `prefix` option is removed (always `Elf`); the internal `ElfToastItem`, `ElfToastList` and `ElfChartXY` are no longer auto-registered.
- CLI: unknown flags, and flags a command does not read, exit with code 1.
- Dependencies: `reka-ui`, `@vueuse/core` and `@nuxt/kit` use caret ranges; the `tailwindcss` peer is `^4.3.0`.

### Added

- Every public component exports its props interface (`<Name>Props`), checked by a test.
- `as` and `asChild` on Card parts, Alert parts, Field description and error, Dialog, Sheet and AlertDialog header and footer, and Table parts; `as` on Alert, Skeleton and Spinner. `ElfCardTitle as="h2"` sets the heading level.
- `invalid` on Input, NumberField, TagsInput, DatePicker, DateRangePicker and Switch; inside an invalid `ElfField` they are marked automatically.
- `glass` on `ElfSelectTrigger`; `loading` on `ElfButton` (disabled, `aria-busy`, spinner); `data-size` on `ElfSheetContent`.
- `ElfSelectValue` shows the localized `selectPlaceholder` ("Select an option") when no placeholder is given.
- Nuxt module: `toast` is auto-imported.
- Docs: an **Examples** gallery with twelve complete screens (admin dashboard, authentication, settings, mail, video streaming, music player, team chat, social feed, e-commerce store, landing page, project board, blog), each working in all ten themes.
- Docs: the new ElfUI logo (eye symbol and wordmark) in the header, favicons, web manifest and social image, and a 3D version of the eye (Three.js) in the landing page hero that follows the pointer and the active theme; brand assets in `brand/`.
- Docs: Upgrading to 1.0, Migrating from hand-rolled components, Accessibility (APG pattern per component, manual screen-reader checklist) and Versioning and stability pages.

## 0.9.0

Layout and utilities: global configuration for overlays, layout recipes, a theme toolkit with an interactive theme builder, and a new `info` colour.

- **Configuration**: `ElfConfigProvider` gains `portalTo` (default teleport target of every overlay), `tooltipDelay` (default 400 ms), `scrollBody` and `useId`. New `useElfConfig()` and `provideElfConfig()` (auto-imported in Nuxt). Every overlay content part (Dialog, AlertDialog, Sheet, Popover, HoverCard, Tooltip, DropdownMenu, ContextMenu, Menubar, Select, Combobox) and `ElfToaster` accept their own `portalTo`. `ElfTooltip` and `ElfTooltipProvider` use `tooltipDelay` unless `delayDuration` is set.
- **Theme toolkit**: `defineElfTheme()`, `elfThemeToCss()`, `parseElfThemeCss()` and `checkElfTheme()` (missing tokens, unreadable values and WCAG contrast with the same rules as `bun run contrast`), plus `elfRequiredTokens`, `elfOptionalTokens`, `colorToHex()` and `elfContrastRatio()`. The colour maths now lives in `src/lib/color.ts` and is shared by CI and the runtime checker.
- Theme: new `--elf-info`, `--elf-info-foreground` and `--elf-info-text` tokens (`bg-info`, `text-info-text`) in all ten themes, and an `info` variant for `ElfAlert`, `ElfBadge` and `ElfToast` (`toast.info()`). Custom themes must define the three new tokens.
- Nuxt module: `elfui.theme` and `elfui.themes` accept custom theme names; the module only adds the CSS of shipped themes, so include your own theme file in `css`.
- Docs: new Configuration guide (the `#elf-portal` contract, SSR, scroll containers), Layout recipes guide (page shell, page header, card grid, responsive form, settings page, dashboard, sign-in card, empty and error pages, all live with copyable code) and an interactive **Create a theme** builder (start from any theme, edit tokens, preview real components, live contrast report, copy the CSS).
- Registry: new `use-elf-config` item.

## 0.8.0

Rich display and media: charts, code and Markdown, trees, resizable panels, ratings, timelines, carousels, file uploads and autocomplete. Heavy libraries are optional peer dependencies loaded on demand, so apps that do not use these components install and ship nothing extra.

- **Chart**: `ElfLineChart`, `ElfAreaChart`, `ElfBarChart` (vertical, horizontal, grouped, stacked) and `ElfDonutChart`, plus `ElfChartContainer`, `ElfChartLegend`, `ElfChartTooltip` and `ElfChartDataTable`. Drawn with Unovis (`@unovis/vue`, `@unovis/ts`, optional peers). Every chart has an accessible data table (hidden by default, toggled with a button), dash patterns per line, locale number formatting, no animation unless `animate` and never under reduced motion, and `glass`.
- Theme: new `--elf-chart-1` to `--elf-chart-5` tokens (`bg-chart-1` ...) in all ten themes, checked at 3:1 on `background` and `card`. Custom themes must define all five.
- **Code block**: `ElfCodeBlock` and `ElfCodeBlockTabs`: syntax highlighting with Shiki (optional peer, only the requested grammar is loaded), themed by ElfUI tokens in all ten themes, filename header, copy button announced through a live region, line numbers, highlighted lines, wrap, max height, `glass`. Plain code is rendered on the server and before highlighting loads.
- **Markdown**: `ElfMarkdown`: safe Markdown rendering with markdown-it and DOMPurify (optional peers). Raw HTML is off by default and sanitized when on; external links get `rel="noopener noreferrer"`, images load lazily, task lists and scrolling tables, fenced code through `ElfCodeBlock`, `.elf-prose` styles.
- **Tree**: `ElfTree` and `ElfTreeItem` on Reka UI Tree: `items`, `getKey`, `getChildren`, `getLabel`, `v-model`, `v-model:expanded`, `multiple`, indentation guides, folder and file icons, `item` and `icon` slots, `glass`.
- **Splitter**: `ElfSplitterGroup`, `ElfSplitterPanel` and `ElfSplitterHandle` on Reka UI Splitter: resizable panels with `direction`, `autoSaveId`, `minSize`, `collapsible`, a keyboard-operable handle with a grip option, `glass`.
- **Rating**: `ElfRating` on Reka UI Rating: `v-model`, `max`, `allowHalf`, `readonly`, `clearable`, sizes, custom icons, localized names.
- **Timeline**: `ElfTimeline` with `Item`, `Marker`, `Connector`, `Content`, `Title` and `Time`: vertical or horizontal, alternate alignment, marker tones, `glass` cards, locale-formatted dates.
- **Carousel**: `ElfCarousel` with `Content`, `Item`, `Previous`, `Next`, `Dots` and `useCarousel()` on Embla (`embla-carousel-vue`, optional peer, loaded lazily): carousel region with labelled slides, arrow keys, vertical orientation, reduced-motion support, `glass`; the autoplay example has a pause button.
- **File upload**: `ElfFileUpload`: dropzone or button, `v-model` (`File[]`), `accept`, `multiple`, `maxSize`, `maxFiles`, `capture`, validation messages announced live and a `reject` event, file list with locale sizes, image thumbnails, per-file progress, remove buttons, `item` slot, `glass`.
- **Autocomplete**: `ElfAutocomplete` on Reka UI Autocomplete: free-text `v-model` with string or object suggestions, groups, `loading`, `ignoreFilter` for async search, `select` event, `glass`.
- i18n: new locale keys for the components above (copy, slides, files, ratings, chart data and more), in English and Turkish.

## 0.7.0

Advanced inputs and internationalization: ten new form components and Turkish/English texts across the library.

- **Internationalization**: every built-in text (close buttons, loading labels, pagination, empty states, data table, sidebar, toaster, theme switcher, date pickers...) now comes from the active locale. Built-in `en` and `tr` locales.
  - `ElfConfigProvider` (`locale`, `dir`) sets the language for everything below it and passes the locale to Reka UI (date and number formatting).
  - Nuxt: `elfui: { locale: 'tr' }` sets the language for the whole app.
  - `useElfLocale()` reads the active locale and its messages, `defineElfLocale(code, messages)` adds another language (missing texts fall back to English), `provideElfLocale()` for plain Vue apps.
  - Label props such as `closeLabel`, `label`, `ariaLabel`, `prevLabel` and DataTable `labels` now default to the locale text; an explicit prop still wins.
  - New docs page: Internationalization, with the full message table.
- **Combobox**: `ElfCombobox` with `Anchor`, `Input`, `Trigger`, `Cancel`, `List`, `Item`, `ItemIndicator`, `Group`, `Label`, `Separator` and `Empty`, on Reka UI Combobox: filtering, single and multiple selection, object values (`by`, `displayValue`), clear button, empty state and `glass`.
- **Command**: `ElfCommand` with `Input`, `List`, `Empty`, `Group`, `Item`, `Shortcut`, `Separator` and `ElfCommandDialog`: an always-open command menu with built-in filtering (`keywords`, custom `filter`), shortcuts, a Ctrl/Cmd+K dialog and `glass`.
- **Calendar**: `ElfCalendar` and `ElfRangeCalendar` on Reka UI with `@internationalized/date` values: min/max, unavailable dates, several months, `weekStartsOn`, locale month and weekday names, `glass`.
- **Date pickers**: `ElfDatePicker` and `ElfDateRangePicker`: a button trigger with a popover calendar, locale-formatted text, `format`, `clearable`, `closeOnSelect`, `header`/`footer` slots and `glass`. `@internationalized/date` is now a dependency.
- **Number field**: `ElfNumberField` with `Input`, `Increment` and `Decrement` on Reka UI NumberField: min, max, step, locale-aware `formatOptions` (currency, percent, units), labelled +/- buttons, `glass`.
- **Tags input**: `ElfTagsInput` with `Item`, `ItemText`, `ItemDelete`, `Input` and `Clear` on Reka UI TagsInput: Enter, comma, delimiter and paste add tags, `max`, no duplicates, `clearable`, `glass`.
- **Pin input**: `ElfPinInput` with `Group`, `Slot` and `Separator` on Reka UI PinInput: numeric or alphanumeric, `mask`, `otp`, `complete` event, `glass`.
- **Input group**: `ElfInputGroup` with `Addon`, `Button` and `Text`: icons, text, keyboard hints and buttons inside one field with one focus ring, block addons for textareas, `glass`.
- Registry: new `use-elf-locale`, `config-provider`, `combobox`, `command`, `calendar`, `date-picker`, `number-field`, `tags-input`, `pin-input` and `input-group` items.
- Example app: uses 0.6 and the `woodelf` theme.

## 0.6.0

Theme names, the new Slider and a frosted-glass option across the library. Breaking: the `elfwood` theme is now `woodelf`.

- Theme: **`elfwood` is renamed to `woodelf`**, so every theme name ends in `elf`. Replace `elfwood` with `woodelf` in `data-theme`, the `elfui.theme` / `elfui.themes` module options, `createElfTheme({ themes })` and `ElfThemeSwitcher` `labels`; the CSS file is now `themes/woodelf.css`. A visitor whose stored choice is `elfwood` falls back to the default theme.
- Theme: new `darkelf` theme, a monochrome shadcn-style dark theme. Pure black background, neutral grey surfaces and borders, a white primary with near-black text, `0.625rem` radius. Select it with `data-theme="darkelf"` or `elfui: { theme: 'darkelf' }`; it is part of `elfThemes`, `useElfTheme()`, `ElfThemeSwitcher`, the `elf-theme` registry item and `elfui init --theme darkelf`.
- Theme: six more themes, for ten in total.
  - `seaelf` (light): white surfaces with deep sea blue.
  - `moonelf`: near-black night surfaces with moonlit blue.
  - `sunelf` (light): warm cream with sun orange and golden yellow.
  - `snowelf` (light): snow white with icy sky blue and extra-round corners.
  - `vampirelf`: pitch black with blood red. `ElfThemeSwitcher` shows it as "Vampire elf".
  - `highelf`: a playful mix on deep indigo (teal primary, purple surfaces, magenta accents, pink focus ring, lime and gold status colours).
- The `elf-theme` registry item now lists every theme file. Every example is still checked with axe in every theme (one test file per theme, six CI shards); the interaction tests run in `elf`, `nova` and `woodelf`.
- **Slider**: new `ElfSlider`, `ElfSliderTrack`, `ElfSliderRange`, `ElfSliderThumb` (`sliderVariants`), built on the Reka UI Slider primitive: `v-model` with `number[]` for single and range values, `min`, `max`, `step`, `minStepsBetweenThumbs`, `orientation`, `inverted`, `disabled`, `name`, `size` (`sm`, `default`, `lg`), `variant` (`default`, `destructive`, `success`, `warning`) and `thumbLabels` for per-thumb names. `aria-label`, `aria-labelledby` and `aria-describedby` go on the thumbs. Arrow keys, Home, End, PageUp and PageDown change the value. Adds a `primary` on `secondary` pair to `bun run contrast`.
- **Glass**: a new frosted-glass option, turned on with a `glass` prop (rendered as `data-glass`).
  - Foundation: seven theme tokens in every theme (`--elf-glass`, `--elf-glass-bg`, `--elf-glass-border`, `--elf-glass-blur`, `--elf-glass-highlight`, `--elf-glass-sheen`, `--elf-glass-muted-foreground`), the exported `glassClasses` helper, and a `glass` prop on `ElfButton`, `ElfCard`, `ElfBadge`, `ElfAlert` and `ElfStatCard` (rendered as `data-glass`). Glass falls back to the opaque surface without `backdrop-filter`, under `prefers-reduced-transparency: reduce` and in forced-colors mode. `bun run contrast` now checks text on the glass surface over pure black and pure white. A new `glass` registry item carries the helper.
  - Overlays: on the floating Content part of `ElfDialogContent`, `ElfAlertDialogContent`, `ElfSheetContent`, `ElfPopoverContent`, `ElfHoverCardContent` and `ElfTooltipContent` (rendered as `data-glass`, text switches to `foreground`; the modal dimming overlay is unchanged).
  - Surfaces and fields: `ElfTabsList`, `ElfInput`, `ElfTextarea`, `ElfToaster` (and per toast through `toast(message, { glass })`), `ElfSidebar`, `ElfAccordion`, `ElfToggle` and `ElfSlider`.
  - Menus: `ElfDropdownMenuContent`, `ElfDropdownMenuSubContent`, `ElfContextMenuContent`, `ElfContextMenuSubContent`, `ElfMenubar`, `ElfMenubarContent`, `ElfMenubarSubContent`, `ElfSelectContent`, `ElfNavigationMenuViewport` and `ElfNavigationMenuContent`, plus `glass` on `ElfNavigationMenu` (forwarded to the viewport, or to each content when `viewport` is off). The floating surface renders `data-glass` and uses `text-foreground`; highlighted items keep their opaque accent fill.

## 0.5.6

- Theme: new optional `--elf-outline` token (`border-outline`) for outline buttons, outline toggles and the selected pagination item, falling back to `--elf-input`. `nova` sets it to the soft `#363636` used by its text fields, so outline buttons and toggles no longer show a bright border. Checkboxes, radios and switches keep `--elf-input` (3:1). `elf` and `elfwood` are unchanged.

## 0.5.5

- Theme: softer text fields in the dark themes. In `elf` and `nova`, Input, Textarea and Select now have a soft `#363636` border (`--elf-field`) and a subtle translucent fill (new optional `--elf-field-bg`, `bg-field-bg`), like shadcn's dark inputs, instead of a bright grey outline. `elfwood` is unchanged. Field borders are no longer part of the 3:1 contrast gate: the fill, the placeholder and the focus ring identify the field.

## 0.5.4

- Theme: softer control borders in the `nova` theme. `--elf-input` (outline buttons, toggles, checkboxes, radios, switches) is now `#5c5c66` (3.08:1) instead of `#71717a`; text fields keep `#71717a` through `--elf-field`.

## 0.5.3

- Theme: the `elf` theme's text field, textarea and select borders (`--elf-field`) are now neutral grey `#6b6b6b` (3.94:1) instead of violet.

## 0.5.2

- Theme: new optional `--elf-field` token (`border-field`) for text field, textarea and select borders, falling back to `--elf-input`. The `elf` theme sets it to a clearer violet `oklch(0.55 0.06 293)` (4.25:1) so field corners no longer fade, while buttons, toggles and other controls keep the softer `--elf-input`. `nova` and `elfwood` are unchanged.

## 0.5.1

- Theme: soften control borders in the `elf` theme. `--elf-input` (outline buttons, toggles, inputs, selects, checkboxes) is now a dim violet `oklch(0.47 0.04 293)` instead of the bright neutral grey `#6b6b6b`; it still meets the 3:1 non-text contrast minimum. The `nova` and `elfwood` themes are unchanged.
- Tabs: the selected tab uses the subtle `border` token instead of `input`, so it no longer shows a bright outline; the background and text colour still mark it.

## 0.5.0

- Make theme switching a one-line setup. The Nuxt module has a new `persist` option (`'cookie'` by default, `'localStorage'` or `false`); its plugin reads the cookie on the server so `<html data-theme>` is correct in the first HTML (unknown cookie values are ignored), and a zero-argument `useElfTheme()` uses the module's `theme`/`themes`/`persist` automatically. In plain Vue, the new `createElfTheme({ themes, defaultTheme, persist })` plugin provides the same defaults. `useElfTheme()` gains `toggle()` (flips two themes, cycles more). Existing options still work and override the shared defaults. The module also injects the boot script that applies the stored theme before first paint. The `useElfTheme` docs page now starts with a Quick start for Nuxt and Vite.
- Add `ElfThemeSwitcher`, a ready-made theme control: `variant` `select` (default), `buttons` (a segmented radio group with arrow-key selection) or `toggle` (one icon button that cycles), `label` and `labels` props, a `themes` subset, a swatch per theme, and support for custom themes. It uses `useElfTheme()`, so it needs no `v-model`. Also added to the registry (with `use-elf-theme` and `elf-themes` lib items) and `llms.txt`.
- Add `ElfBreadcrumb`, `ElfBreadcrumbList`, `ElfBreadcrumbItem`, `ElfBreadcrumbLink` (`asChild` for router links), `ElfBreadcrumbPage`, `ElfBreadcrumbSeparator` and `ElfBreadcrumbEllipsis`, composed from native elements: a labelled `nav` with an ordered list, `aria-current="page"` on the last item, aria-hidden separators (any icon through the slot, mirrored in RTL) and an ellipsis that collapses long trails when placed inside an `ElfDropdownMenuTrigger`.
- Add `ElfPagination`, `ElfPaginationContent`, `ElfPaginationItem`, `ElfPaginationEllipsis`, `ElfPaginationFirst`, `ElfPaginationPrev`, `ElfPaginationNext`, `ElfPaginationLast` and `ElfSimplePagination`, built on the Reka UI Pagination primitive: `v-model:page`, `total`, `itemsPerPage`, `siblingCount` (default 1) and `showEdges` (default true), a labelled `nav` with a list of native buttons, `aria-current="page"`, disabled ends, a `disabled` state, and a previous/next bar with a translatable status for simple lists.
- Add `ElfToggle`, `ElfToggleGroup` and `ElfToggleGroupItem` (`toggleVariants`), built on the Reka UI Toggle and ToggleGroup primitives: `variant` `default` or `outline`, `size` `sm`, `default` or `lg`, `v-model`, group `type` `single` or `multiple`, a `joined` segmented layout, per-item overrides, roving focus with arrow keys, Home and End. A toggle is a button with `aria-pressed`; a group renders `role="group"` with `aria-pressed` items. Replaces filter chips and sort selectors.
- Add `ElfAspectRatio`, built on the Reka UI AspectRatio primitive: a fixed `ratio` frame that fills its parent's width, clips and rounds its content, and crops an `img` or `video` child to cover.
- Add `ElfTable` with `ElfTableCaption`, `ElfTableHeader`, `ElfTableBody`, `ElfTableFooter`, `ElfTableRow`, `ElfTableHead` and `ElfTableCell`, on a native table: a required `caption` (optionally `captionHidden`), `density` (`compact`, `default`, `comfortable`), `stickyHeader`, `stackOnMobile` (rows become `label: value` cards below `sm`, with ARIA table roles so the semantics survive), a scroll container that becomes a focusable named region only while it overflows, `sort` on `ElfTableHead` for `aria-sort` (the base for the later data table) and `selected` on `ElfTableRow`.
- Add `ElfEmpty` with `ElfEmptyHeader`, `ElfEmptyMedia` (`variant` `default` or `icon`, `emptyMediaVariants`), `ElfEmptyTitle` (renders an `h3`, configurable with `as`), `ElfEmptyDescription` and `ElfEmptyContent`: an empty state for lists, tables and searches with no results.
- Add `ElfStatCard` and `ElfStatCardLink` (`statCardVariants`): a KPI tile with `label`, `value`, `hint`, `trend` (`trendDirection`, `trendLabel`), `tone` (`default`, `success`, `warning`, `destructive`) and a `loading` skeleton state with `aria-busy`; `ElfStatCardLink` (`as`, `asChild`) stretches one link over the whole card.
- Add `ElfNavigationMenu` with `ElfNavigationMenuList`, `ElfNavigationMenuItem`, `ElfNavigationMenuTrigger`, `ElfNavigationMenuContent`, `ElfNavigationMenuLink` (`variant` `item` or `trigger`, `active`), `ElfNavigationMenuViewport` and `ElfNavigationMenuIndicator`, built on the Reka UI NavigationMenu primitive: a `nav` landmark following the disclosure navigation pattern, flyout panels that share one animated viewport (`viewport` prop, off to place each panel under its trigger), hover and click open, Escape returns focus to the trigger, 40px touch targets on small screens. Exports `navigationMenuTriggerStyle` and `navigationMenuItemLinkClass` for router links.
- Add `ElfMenubar` with `ElfMenubarMenu`, `ElfMenubarTrigger`, `ElfMenubarContent` and the same item parts as `ElfDropdownMenu` (`Item`, `CheckboxItem`, `RadioGroup`, `RadioItem`, `Label`, `Group`, `Separator`, `Shortcut`, `Sub`, `SubTrigger`, `SubContent`), built on the Reka UI Menubar primitive: a `menubar` with one tab stop, arrow-key movement along the bar (wrapping by default), ArrowLeft and ArrowRight to switch open menus, hover to switch while a menu is open, and the shared menu styles of the dropdown menu (so it depends on it in the registry).
- Add `ElfSidebar`, composed from `ElfSheet`, `ElfTooltip`, `ElfSeparator` and `ElfScrollArea` (and `ElfCollapsible` for collapsible groups): `ElfSidebarProvider` (`v-model:open`, `defaultOpen`, Ctrl/Cmd+B `shortcut`, optional `storageKey` persistence), `ElfSidebar` (`side`, `variant` sidebar, floating or inset, `collapsible` offcanvas, icon or none), `ElfSidebarHeader`, `Content`, `Footer`, `Separator`, `Group`, `GroupLabel`, `GroupContent`, `Menu`, `MenuItem`, `MenuButton` (`isActive`, `tooltip` shown in the icon rail, `as-child` for links), `MenuBadge`, `MenuSub`, `Trigger`, `Rail` and `Inset`, plus `useSidebar()` and `sidebarMenuButtonVariants`. Below 768px it becomes an off-canvas sheet with 40px touch rows that closes when a link is chosen; width and slide animations stop under reduced motion.
- Add `ElfStepper`, `ElfStepperItem`, `ElfStepperTrigger`, `ElfStepperIndicator`, `ElfStepperTitle`, `ElfStepperDescription` and `ElfStepperSeparator`, built on the Reka UI Stepper primitive: 1-based `v-model`, `orientation` (`horizontal` | `vertical`), `linear` (default) or free navigation, disabled and completed steps, a check icon for finished steps, a separator that fills with the primary colour, arrow-key navigation, a polite "Step n of m" announcement and slot props (`nextStep`, `prevStep`, `goToStep`, `hasNext`, `hasPrev`) for Back and Next buttons.
- Fix the hover contrast of the primary `ElfButton` and default `ElfBadge` link in the `elfwood` theme (white on `#2c8c50`, 4.22:1): the hover fill now comes from the new optional `--elf-primary-hover` token (`#166534` in elfwood, 7.13:1). Elf and nova keep their look; custom themes that omit the token keep the previous 90% mix of `primary`. `bun run contrast` checks `primary-foreground` on `primary-hover`.
- Add `ElfDataTable`, composed on `ElfTable` with `@tanstack/vue-table` (a new dependency, used only by this component): `columns` (build them with `createDataTableColumnHelper<Row>()`), `data`, `rowKey`, sortable headers that are real buttons inside the `th` with `aria-sort`, `v-model:sorting`, `selection` (`selectable` adds labelled checkboxes), `columnVisibility`, `pagination` (`pageSize`) and `globalFilter` (`searchable` shows an `ElfInput`, `column-toggle` an `ElfDropdownMenu` of checkbox items), `loading` skeleton rows and an `ElfEmpty` default for no rows, server-driven mode (`manual-sorting`, `manual-filtering`, `manual-pagination`, `row-count`), the slots `cell-<key>`, `header-<key>`, `actions`, `empty` and `loading`, translatable `labels`, `stack-on-mobile`, and `ElfPagination` on wide screens with a compact `ElfSimplePagination` below `sm`.
- Fix `ElfAvatarGroup` clipping initials: the group overlap is now `-space-x-1.5` and the fallback is `tracking-tight`.

## 0.4.0

- **Breaking: the `novatron` theme is now `nova`.** `data-theme="novatron"` becomes `data-theme="nova"`, the file `@xouyi/elfui/themes/novatron.css` becomes `@xouyi/elfui/themes/nova.css`, the Nuxt option `elfui: { theme: 'novatron' }` becomes `theme: 'nova'` (also in `themes: [...]`), `elfui init --theme novatron` becomes `--theme nova`, and `useElfTheme` values stored as `novatron` (cookie or localStorage) must be migrated to `nova`. No compatibility alias. The tokens are unchanged. To migrate: search your project for `novatron` in HTML, CSS imports, `nuxt.config.ts` and stored theme values, and replace it with `nova`.
- Add the `elfwood` theme, the first light theme: white and near-white surfaces, deep forest-green primary (`#15803d`), 0.5rem radius, `color-scheme: light`. Available as `data-theme="elfwood"`, `@xouyi/elfui/themes/elfwood.css`, the Nuxt `theme`/`themes` options, `elfui init --theme elfwood`, `elfThemes` and the docs switcher (with a light Shiki theme). Every example passes axe and every token pair passes `bun run contrast` in it.
- Add the `--elf-success-text` and `--elf-warning-text` tokens and the `text-success-text` / `text-warning-text` utilities: readable status text and icons on `background`, `card` and `popover` (4.5:1, checked by `bun run contrast`). `ElfAlert` titles and icons use them. Custom themes must define both (copy `success` and `warning` for a dark theme).
- Add the `glow` prop to `ElfButton` (and the `glow` variant of `buttonVariants`): a soft glow in the colour of the variant, stronger on hover and keyboard focus, no layout change, static under `prefers-reduced-motion` and removed in `forced-colors`. It is driven by the new `--elf-glow` theme token, a percentage used by `color-mix` (elf `40%`, nova `45%`, elfwood `22%`); custom themes may omit it (a 40% default applies).
- Add `ElfGradientText`, built on `Primitive` (`as`, `asChild`, default `span`): `variant` presets `brand` (theme primary into foreground), `aurora`, `sunset` and `forest`, custom `from`, `via` and `to` colours, `direction`, and an `animate` shimmer that is static under `prefers-reduced-motion`. The text stays real and selectable, `forced-colors` falls back to `CanvasText`, and a unit test checks every preset stop against every theme background (4.5:1). Exports `gradientTextPresets` and `gradientTextDirections`.
- Add `ElfTooltip`, `ElfTooltipTrigger`, `ElfTooltipContent` and `ElfTooltipProvider`, built on the Reka UI Tooltip primitive: opens on hover and keyboard focus, closes on Escape, hoverable content, a shared open delay through the provider (400 ms by default), `side`/`align`, `v-model:open`, and a standalone mode that creates its own provider.
- Add `ElfPopover`, `ElfPopoverTrigger`, `ElfPopoverAnchor`, `ElfPopoverContent` and `ElfPopoverClose`, built on the Reka UI Popover primitive: anchored interactive panel, `v-model:open`, `side`/`align`, optional `modal` focus trap, focus moves in and returns to the trigger, Escape and outside click close, never exceeds the viewport.
- Add `ElfHoverCard`, `ElfHoverCardTrigger` and `ElfHoverCardContent`, built on the Reka UI HoverCard primitive: link preview that opens on hover and keyboard focus with configurable `openDelay` and `closeDelay`, Escape closes, `side`/`align`, `v-model:open`; shares the panel styles of `ElfPopover` (`popoverPanelClass`).
- Add `ElfDropdownMenu` with `ElfDropdownMenuTrigger`, `ElfDropdownMenuContent`, `ElfDropdownMenuItem` (`variant` default or destructive, `inset`), `ElfDropdownMenuCheckboxItem`, `ElfDropdownMenuRadioGroup`, `ElfDropdownMenuRadioItem`, `ElfDropdownMenuLabel`, `ElfDropdownMenuGroup`, `ElfDropdownMenuSeparator`, `ElfDropdownMenuShortcut` and `ElfDropdownMenuSub`, `ElfDropdownMenuSubTrigger`, `ElfDropdownMenuSubContent`, built on the Reka UI DropdownMenu primitive: roving focus, typeahead, sub menus, 40px touch rows on small screens, and shortcut hints for `ElfKbd`. The shared class helpers (`menuContentClass`, `menuItemVariants`, `menuLabelClass`, `menuSeparatorClass`, `menuShortcutClass`) are exported.
- Add `ElfContextMenu` with `ElfContextMenuTrigger`, `ElfContextMenuContent` and the same item parts as `ElfDropdownMenu` (`Item`, `CheckboxItem`, `RadioGroup`, `RadioItem`, `Label`, `Group`, `Separator`, `Shortcut`, `Sub`, `SubTrigger`, `SubContent`), built on the Reka UI ContextMenu primitive: opens on right-click, long-press, Shift+F10 and the ContextMenu key, shares its styles with the dropdown menu.
- Add `ElfScrollArea` and `ElfScrollBar`, built on the Reka UI ScrollArea primitive: native scrolling with styled scrollbars, `type` (`hover`, `scroll`, `auto`, `always`), `orientation` (`vertical`, `horizontal`, `both`), `scrollHideDelay`, a keyboard focusable viewport with a focus ring, and a `label` that names it as a region.
- Add `ElfAlertDialog` with `ElfAlertDialogTrigger`, `ElfAlertDialogContent`, `ElfAlertDialogHeader`, `ElfAlertDialogTitle`, `ElfAlertDialogDescription`, `ElfAlertDialogFooter`, `ElfAlertDialogCancel` and `ElfAlertDialogAction`, built on the Reka UI AlertDialog primitive: role `alertdialog`, initial focus on Cancel, never dismissed by an outside click, a destructive action variant, and the same surface as `ElfDialog` (its overlay and content classes are now shared through `dialogOverlayClass` and `dialogContentClass`).
- Add `ElfSheet` with `ElfSheetTrigger`, `ElfSheetContent`, `ElfSheetHeader`, `ElfSheetTitle`, `ElfSheetDescription`, `ElfSheetFooter` and `ElfSheetClose` (`sheetVariants`), built on the Reka UI Dialog primitive: `side` (`top` | `right` | `bottom` | `left`), `size` (`sm` | `default` | `lg` | `full`), a mobile-friendly bottom sheet with safe-area padding, a 40px close button on small screens, slide animations with a reduced-motion fallback. Adds the `elf-slide-*` keyframes to `styles.css`.
- Add `ElfToaster` and `useToast()` / `toast` (`toastVariants`), built on the Reka UI Toast viewport and manager: `toast(message, { description, variant, duration, action })`, `toast.success`, `toast.warning`, `toast.error`, `toast.promise`, `toast.update` and `toast.dismiss`; `position`, `limit`, `duration`, `hotkey` (F8) props, swipe to dismiss, pause on hover and focus, persistent polite (`role=status`) and assertive (`role=alert`) live regions, safe-area aware layout and a module-singleton queue that is a no-op on the server. The Nuxt module auto-imports `useToast`.
- Add `ElfCollapsible`, `ElfCollapsibleTrigger` and `ElfCollapsibleContent`, built on the Reka UI Collapsible primitive: `v-model:open`, `disabled`, a height animation that settles at the natural height, and a reduced-motion fallback. Adds the `elf-collapsible-*` keyframes to `styles.css` and the shared `collapsibleContentClass`.
- Add `ElfAccordion`, `ElfAccordionItem`, `ElfAccordionTrigger` and `ElfAccordionContent`, built on the Reka UI Accordion primitive: `type` `single` (with `collapsible`) or `multiple`, `v-model`, disabled items, arrow-key, Home and End navigation, an animated height shared with `ElfCollapsible`, a rotating chevron (`icon` slot) and reduced-motion fallbacks.
- Add the optional `--elf-overlay` theme token: the scrim colour behind `ElfDialog`, `ElfAlertDialog` and `ElfSheet` (default `rgb(0 0 0 / 0.8)`; `elfwood` uses a lighter green-black). The docs set `color-scheme` to `light dark` so light-theme visitors see no dark flash.
- `ElfToaster` status icons use `text-success-text` and `text-warning-text`, so they stay readable on the light `elfwood` surfaces.

- Add the `useElfTheme()` composable (`theme`, `themes`, `setTheme`, `cycle`) and `elfThemeBootScript()`: reads and sets `data-theme` on `<html>`, SSR-safe (per-app state, no `document` access on the server), typed theme names with support for custom themes, optional persistence in a cookie or localStorage, auto-imported by the Nuxt module. `elfThemes`, `ElfTheme` and the new `isElfTheme()` now live in `src/lib/themes.ts` and are still exported from the package root.
- Add the `--elf-destructive-text` token and the `text-destructive-text` utility: readable error text on `background`, `card` and `popover` (7.2:1 or better in both themes, checked by `bun run contrast`). `ElfFieldError`, the required marker of `ElfFieldLabel`, the Input, Textarea and Label examples and `ElfAlert` use it instead of mixing `destructive` with white. Custom themes must define `--elf-destructive-text`.
- Add `ElfAvatar`, `ElfAvatarImage`, `ElfAvatarFallback` and `ElfAvatarGroup` (`avatarVariants`), built on the Reka UI Avatar primitive: image with fallback, initials from `name`, `size` (`sm` | `default` | `lg` | `xl`), a `label` that exposes the avatar as one named image, and an overlapping group.
- Add `ElfProgress`, built on the Reka UI Progress primitive: determinate (`v-model`, `max`) and indeterminate (`null`) bars, `size`, `label`, `aria-labelledby` wiring, `getValueText`, `indicatorClass`, and a reduced-motion fallback. Adds the `elf-progress-indeterminate` keyframes to `styles.css`.
- Add `ElfAlert`, `ElfAlertTitle` and `ElfAlertDescription` (`alertVariants`): `default`, `destructive`, `success` and `warning` variants with per-variant icons, an `icon` slot, `showIcon`, and `role` handling (`alert` for destructive, `status` otherwise, `none` to drop the role).
- Add `ElfSelect` with `ElfSelectTrigger`, `ElfSelectValue`, `ElfSelectContent`, `ElfSelectItem`, `ElfSelectGroup`, `ElfSelectLabel`, `ElfSelectSeparator`, `ElfSelectScrollUpButton` and `ElfSelectScrollDownButton`, built on the Reka UI Select primitive: popper positioning, typeahead, `size`, `invalid`, 16px text on small screens, and `ElfField` wiring through `ElfFieldControl` around the trigger.
- Add `ElfSwitch`, built on the Reka UI Switch primitive: `v-model`, `size` (`default` | `sm`, exported `switchVariants`), `disabled`, a `thumb` slot, Space and Enter toggling, and `ElfField` wiring.
- Add `ElfRadioGroup` and `ElfRadioGroupItem`, built on the Reka UI RadioGroup primitive: `v-model`, `orientation`, `disabled`, `required`, `invalid`, roving arrow-key selection, and in `ElfField` the group is named by the field label and gets the described, invalid and required wiring.
- Add `ElfCheckbox`, built on the Reka UI Checkbox primitive: `v-model` (`boolean | 'indeterminate'`), `invalid`, `disabled`, `required`, a custom indicator slot, and automatic id, `aria-describedby`, `aria-invalid` and required wiring inside `ElfField`.
- Theme: the `elf` theme now uses pure black, neutral (zero-chroma) surfaces instead of purple-tinted near-black: background `#000000`, card `#0a0a0a`, popover `#0f0f0f`, muted `#171717`, secondary `#1c1c1c`, border `#262626`, input `#6b6b6b`. Violet stays the brand accent (`primary`, `ring`) and `accent` is a subtle violet for hover and selected states. All pairs still pass WCAG AA (`bun run contrast`). Visual baselines of the `elf` theme change.

## 0.3.0

- **Breaking rename: `@elf/ui` is now `@xouyi/elfui`.** The package is published on npm as `@xouyi/elfui` (the unscoped `elfui` name was rejected by npm as too similar to the existing `elf-ui`). Imports become `from '@xouyi/elfui'`, `@xouyi/elfui/nuxt`, `@xouyi/elfui/styles.css`, `@xouyi/elfui/themes/*.css` and `@xouyi/elfui/lib/utils`. The installed CLI binary is still `elfui`, the Nuxt module option key becomes `elfui:` (was `elf:`) and the `Elf` component prefix is unchanged. No compatibility shim: `@elf/ui` was never published to npm. Upgrade from a GitHub install: `bun remove @elf/ui && bun add @xouyi/elfui`, then rename the imports and the `elf:` config key.
- Add the `elfui` CLI (`bunx @xouyi/elfui@latest init | add | list | diff`; the installed binary is `elfui`): sets up Nuxt or Vite + Vue projects idempotently and copies registry components with import rewriting, never overwriting without `--overwrite`. Zero runtime dependencies, built to `dist/cli.mjs`; unit and end-to-end tests run in `bun run check`.
- Release: pushing a `vX.Y.Z` tag publishes to npm with Trusted Publishing (OIDC, provenance, `-beta.N` goes to the `next` tag) and creates the GitHub Release from this changelog.
- Docs: Installation pages rewritten around `bun add @xouyi/elfui` and `bunx @xouyi/elfui@latest init`; new CLI page; GitHub installs moved to "Install from GitHub".
- npm-ready package: `files` whitelist, `publishConfig` (public, provenance), `bin`, `keywords`, `homepage`, `bugs`, `engines` and peer dependencies (`vue`, `tailwindcss`, `@tailwindcss/vite`, `typescript`, optional `nuxt`).
- Add `ElfField` with `ElfFieldControl`, `ElfFieldLabel`, `ElfFieldDescription` and `ElfFieldError`: label, control, description and error wired through `id`, `for`, `aria-describedby`, `aria-invalid` and `aria-required`, plus `useFieldContext()`; works with `ElfInput` and `ElfTextarea`.
- Add `ElfTextarea`: native textarea with `v-model`, `autoResize`, `invalid`, `rows` and `maxlength`, sharing the `ElfInput` styles.
- Add `ElfSkeleton`: a decorative placeholder block (`aria-hidden`, reduced-motion aware).
- Add `ElfSpinner`: an SVG busy indicator with `size` and an announced `label` (`role="status"`), reduced-motion aware.
- Add `ElfKbd` and `ElfKbdGroup`, composed from the native `kbd` element.
- Add `ElfSeparator`, built on the Reka UI Separator primitive (`orientation`, `decorative`, default decorative).
- Add `ElfLabel`, built on the Reka UI Label primitive (`for`, `as`, `asChild`), with `peer-disabled` and `group` disabled styling.
- Add `ElfVisuallyHidden`, built on the Reka UI VisuallyHidden primitive (`as`, `asChild`, `feature`).
- Docs: Storybook is gone. The documentation is a Nuxt 4 + Nuxt Content site (`apps/docs`) built with ElfUI itself, with live previews and copyable source for every example, API tables generated from the component sources (`vue-component-meta`), a live theme token and contrast table, Cmd/Ctrl+K search, and a page per component. Published at https://xouyi.github.io/elfUI/.
- Examples: component stories became `src/components/<name>/examples/*.vue`, the single source for docs previews and tests.
- The repository is now `xouyi/elfUI`. Registry URLs are `https://xouyi.github.io/elfUI/r/`.
- Removed `bun run storybook`, `bun run build-storybook` and the Storybook-based tests; `bun run check` builds the docs site instead (`bun run docs:build`).
- Tests: Vitest browser project (real Chromium) mounts every example in both themes and requires zero `axe-core` violations, plus interaction tests for Dialog focus and Escape handling, Tabs keyboard navigation, Button `as-child` and Input `v-model`. `bun run test:browser`.
- Visual regression: Playwright screenshots every example in isolation (`/__examples/<component>/<example>` on the docs site) in both themes at 1280 and 360 px; baselines are created only by the Visual baselines workflow in the Playwright image. New docs page "Testing".
- Fix: the Input "Invalid" example error text now meets 4.5:1 contrast in both themes.

## 0.2.0

- Docs site: Storybook guides (introduction, getting started, theming, without Nuxt, registry, AI assistants) and a docs page per component, published to GitHub Pages at https://xouyi.github.io/elf/.
- `llms.txt` and `llms-full.txt` generated from the component sources (`bun run llms`, `bun run llms:check`).
- Registry items now point at `https://xouyi.github.io/elf/r/`; the raw GitHub URLs remain a fallback.
- Example project `examples/nuxt-demo` that installs Elf from a GitHub tag, with a CI build job.
- Quality gate: `bun run check` (typecheck, ESLint, unit and Storybook a11y tests in both themes, contrast, registry and llms drift checks, Storybook and playground builds) runs in CI on every push and pull request and as a pre-push hook; Playwright visual regression job; `bun run release` refuses to tag unless the gate passes.
- Deterministic registry and llms generation across operating systems.

## 0.1.0

- Initial release: Button, Input, Badge, Card, Dialog, Tabs.
- Themes: `elf` (default) and `novatron`.
- Nuxt module (`@elf/ui/nuxt`) and shadcn-vue registry.
