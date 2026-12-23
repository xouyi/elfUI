/**
 * Generates registry/_generated from src/ and registry.json.
 *
 * Source files use relative imports so the npm package works without aliases.
 * Registry copies use shadcn-vue aliases (@/lib/utils, @/components/ui/*),
 * which the shadcn-vue CLI rewrites to the consumer's components.json aliases.
 */
import { cpSync, mkdirSync, readdirSync, readFileSync, rmSync, writeFileSync } from 'node:fs'
import { join } from 'node:path'
import { elfThemes } from '../src/lib/themes'

const root = join(import.meta.dirname, '..')
const out = join(root, 'registry', '_generated')
rmSync(out, { recursive: true, force: true })

const rewrite = (s: string) =>
  s
    .replaceAll(/from '\.\.\/\.\.\/lib\/utils'/g, 'from \'@/lib/utils\'')
    .replaceAll(/from '\.\.\/\.\.\/composables\/use-elf-theme'/g, 'from \'@/lib/use-elf-theme\'')
    .replaceAll(/from '\.\.\/\.\.\/composables\/use-elf-locale'/g, 'from \'@/lib/use-elf-locale\'')
    .replaceAll(/from '\.\.\/\.\.\/composables\/use-elf-config'/g, 'from \'@/lib/use-elf-config\'')
    .replaceAll(/from '\.\.\/([a-z-]+)'/g, 'from \'@/components/ui/$1\'')

// Primary host is GitHub Pages; https://raw.githubusercontent.com/xouyi/elfUI/main/registry/r is the fallback.
const REGISTRY = 'https://xouyi.github.io/elfUI/r'
const dep = (name: string) => `${REGISTRY}/${name}.json`

mkdirSync(join(out, 'lib'), { recursive: true })
writeFileSync(join(out, 'lib', 'utils.ts'), readFileSync(join(root, 'src/lib/utils.ts'), 'utf8'))
writeFileSync(join(out, 'lib', 'glass.ts'), readFileSync(join(root, 'src/lib/glass.ts'), 'utf8'))
writeFileSync(join(out, 'lib', 'themes.ts'), readFileSync(join(root, 'src/lib/themes.ts'), 'utf8'))
// The theme composable lives in src/composables; in a project it is a lib file so that the CLI's `@/lib/*` rewrite resolves it.
writeFileSync(join(out, 'lib', 'use-elf-theme.ts'), readFileSync(join(root, 'src/composables/use-elf-theme.ts'), 'utf8').replaceAll(/from '\.\.\/lib\/themes'/g, 'from \'@/lib/themes\''))
// The locale composable (messages, useElfLocale, provideElfLocale) is a lib file too; components read their built-in texts from it.
writeFileSync(join(out, 'lib', 'use-elf-locale.ts'), readFileSync(join(root, 'src/composables/use-elf-locale.ts'), 'utf8'))
// The global defaults composable (portal target, tooltip delay) is a lib file; overlays and the config provider read it.
writeFileSync(join(out, 'lib', 'use-elf-config.ts'), readFileSync(join(root, 'src/composables/use-elf-config.ts'), 'utf8'))

const meta: Record<string, { title: string, description: string, dependencies: string[], registryDependencies?: string[] }> = {
  button: { title: 'Button', description: 'Button with default, secondary, outline, ghost, destructive and link variants.', dependencies: ['reka-ui', 'class-variance-authority'], registryDependencies: [dep('glass')] },
  input: { title: 'Input', description: 'Text input with v-model support.', dependencies: ['@vueuse/core'], registryDependencies: [dep('glass')] },
  badge: { title: 'Badge', description: 'Badge with default, secondary, outline, destructive, success and warning variants.', dependencies: ['reka-ui', 'class-variance-authority', '@vueuse/core'], registryDependencies: [dep('glass')] },
  card: { title: 'Card', description: 'Card with header, title, description, action, content and footer.', dependencies: [], registryDependencies: [dep('glass')] },
  dialog: { title: 'Dialog', description: 'Accessible modal dialog built on Reka UI.', dependencies: ['reka-ui', '@vueuse/core', '@lucide/vue'], registryDependencies: [dep('use-elf-config'), dep('use-elf-locale'), dep('button'), dep('glass')] },
  tabs: { title: 'Tabs', description: 'Accessible tabs built on Reka UI.', dependencies: ['reka-ui', '@vueuse/core'], registryDependencies: [dep('glass')] },
  label: { title: 'Label', description: 'Accessible label for a form control, built on Reka UI.', dependencies: ['reka-ui'] },
  separator: { title: 'Separator', description: 'Horizontal or vertical divider, built on Reka UI.', dependencies: ['reka-ui'] },
  kbd: { title: 'Kbd', description: 'Keyboard key hint with a group for shortcuts.', dependencies: ['reka-ui'] },
  spinner: { title: 'Spinner', description: 'Indeterminate busy indicator announced through role status.', dependencies: ['class-variance-authority'], registryDependencies: [dep('use-elf-locale'), dep('visually-hidden')] },
  skeleton: { title: 'Skeleton', description: 'Placeholder block shown while content loads.', dependencies: [] },
  textarea: { title: 'Textarea', description: 'Multi-line text input with v-model and optional auto-grow.', dependencies: ['@vueuse/core'], registryDependencies: [dep('glass')] },
  field: { title: 'Field', description: 'Form row with label, control, description and error wired through ids and ARIA attributes.', dependencies: ['reka-ui', 'class-variance-authority'], registryDependencies: [dep('label')] },
  checkbox: { title: 'Checkbox', description: 'Binary or indeterminate selection control built on Reka UI.', dependencies: ['reka-ui', '@vueuse/core', '@lucide/vue'], registryDependencies: [dep('field')] },
  'radio-group': { title: 'Radio Group', description: 'Mutually exclusive options with arrow-key navigation, built on Reka UI.', dependencies: ['reka-ui', '@vueuse/core'], registryDependencies: [dep('field')] },
  switch: { title: 'Switch', description: 'On/off setting with sm and default sizes, built on Reka UI.', dependencies: ['reka-ui', '@vueuse/core', 'class-variance-authority'] },
  select: { title: 'Select', description: 'Dropdown to choose one value from a list, with groups, typeahead and scroll buttons, built on Reka UI.', dependencies: ['reka-ui', '@vueuse/core', '@lucide/vue', 'class-variance-authority'], registryDependencies: [dep('use-elf-config'), dep('glass'), dep('field')] },
  alert: { title: 'Alert', description: 'Static message with default, destructive, success and warning variants and live region handling.', dependencies: ['class-variance-authority', '@lucide/vue'], registryDependencies: [dep('glass')] },
  progress: { title: 'Progress', description: 'Determinate and indeterminate progress bar built on Reka UI.', dependencies: ['reka-ui', '@vueuse/core', 'class-variance-authority'] },
  'gradient-text': { title: 'Gradient Text', description: 'Inline gradient text with theme-aware presets, custom stops, direction and a reduced-motion-safe shimmer.', dependencies: ['reka-ui'] },
  avatar: { title: 'Avatar', description: 'Image with initials fallback, four sizes and an overlapping group, built on Reka UI.', dependencies: ['reka-ui', '@vueuse/core', 'class-variance-authority'] },
  'scroll-area': { title: 'Scroll Area', description: 'Scrolling container with styled scrollbars that stays keyboard scrollable, built on Reka UI.', dependencies: ['reka-ui', '@vueuse/core'] },
  'context-menu': { title: 'Context Menu', description: 'Right-click, long-press and keyboard menu with the same parts and styles as the Dropdown Menu, built on Reka UI.', dependencies: ['reka-ui', '@vueuse/core', '@lucide/vue'], registryDependencies: [dep('use-elf-config'), dep('glass'), dep('dropdown-menu')] },
  'dropdown-menu': { title: 'Dropdown Menu', description: 'Action menu opened from a button with items, checkbox and radio items, groups, sub menus and shortcuts, built on Reka UI.', dependencies: ['reka-ui', '@vueuse/core', '@lucide/vue', 'class-variance-authority'], registryDependencies: [dep('use-elf-config'), dep('glass')] },
  'hover-card': { title: 'Hover Card', description: 'Rich preview on hover or focus of a link, built on Reka UI and sharing the Popover panel styles.', dependencies: ['reka-ui', '@vueuse/core'], registryDependencies: [dep('use-elf-config'), dep('popover'), dep('glass')] },
  popover: { title: 'Popover', description: 'Anchored interactive panel with trigger, anchor and close parts, built on Reka UI.', dependencies: ['reka-ui', '@vueuse/core'], registryDependencies: [dep('use-elf-config'), dep('glass')] },
  tooltip: { title: 'Tooltip', description: 'Short non-interactive hint on hover or focus with a shared delay provider, built on Reka UI.', dependencies: ['reka-ui', '@vueuse/core'], registryDependencies: [dep('use-elf-config'), dep('glass')] },
  toggle: { title: 'Toggle', description: 'Pressable toggle button and a single or multiple toggle group with default and outline variants, built on Reka UI.', dependencies: ['reka-ui', '@vueuse/core', 'class-variance-authority'], registryDependencies: [dep('glass')] },
  'aspect-ratio': { title: 'Aspect Ratio', description: 'Fixed-ratio frame for images, video and placeholders, built on Reka UI.', dependencies: ['reka-ui', '@vueuse/core'] },
  'visually-hidden': { title: 'Visually Hidden', description: 'Hides content visually while keeping it available to assistive technology.', dependencies: ['reka-ui'] },
  'alert-dialog': { title: 'Alert Dialog', description: 'Modal that demands a decision, with Cancel and Action parts and initial focus on Cancel, built on Reka UI.', dependencies: ['reka-ui', '@vueuse/core'], registryDependencies: [dep('use-elf-config'), dep('button'), dep('dialog'), dep('glass')] },
  sheet: { title: 'Sheet', description: 'Edge-anchored modal panel (top, right, bottom, left) with a mobile-friendly bottom sheet, built on Reka UI Dialog.', dependencies: ['reka-ui', '@vueuse/core', '@lucide/vue', 'class-variance-authority'], registryDependencies: [dep('use-elf-config'), dep('use-elf-locale'), dep('dialog'), dep('glass')] },
  toast: { title: 'Toast', description: 'Toaster and useToast(): a queue of transient notifications with variants, actions, promise toasts, swipe to dismiss and an F8 hotkey, built on Reka UI Toast.', dependencies: ['reka-ui', '@vueuse/core', '@lucide/vue', 'class-variance-authority'], registryDependencies: [dep('use-elf-config'), dep('use-elf-locale'), dep('glass'), dep('button')] },
  collapsible: { title: 'Collapsible', description: 'Single show and hide region with an animated height, built on Reka UI.', dependencies: ['reka-ui', '@vueuse/core'] },
  accordion: { title: 'Accordion', description: 'Stacked collapsible sections, single or multiple, with arrow-key navigation, built on Reka UI.', dependencies: ['reka-ui', '@vueuse/core', '@lucide/vue'], registryDependencies: [dep('glass'), dep('collapsible')] },
  'theme-switcher': { title: 'Theme Switcher', description: 'Ready-made control to switch themes as a select, a segmented radio group or one toggle button, driven by useElfTheme.', dependencies: ['reka-ui', '@lucide/vue', 'vue'], registryDependencies: [dep('button'), dep('select'), dep('use-elf-theme')] },
  breadcrumb: { title: 'Breadcrumb', description: 'Hierarchical location trail with list, item, link, page, separator and ellipsis parts, composed from native elements.', dependencies: ['reka-ui', '@lucide/vue'], registryDependencies: [dep('use-elf-locale')] },
  pagination: { title: 'Pagination', description: 'Page navigation with numbers, ellipsis, first, previous, next and last, plus a simple previous/next bar, built on Reka UI.', dependencies: ['reka-ui', '@vueuse/core', '@lucide/vue'], registryDependencies: [dep('use-elf-locale'), dep('button')] },
  table: { title: 'Table', description: 'Semantic styled table with caption, density, sticky header, sortable header affordance and a stacked-card mode on small screens.', dependencies: ['@vueuse/core'] },
  empty: { title: 'Empty', description: 'Empty state with media, title, description and action parts.', dependencies: ['reka-ui', 'class-variance-authority'] },
  'stat-card': { title: 'Stat Card', description: 'KPI tile with label, value, hint, trend, variant, loading state and an optional stretched link.', dependencies: ['reka-ui', '@lucide/vue', 'class-variance-authority'], registryDependencies: [dep('use-elf-locale'), dep('skeleton'), dep('visually-hidden'), dep('glass')] },
  'navigation-menu': { title: 'Navigation Menu', description: 'Top-level site navigation with flyout panels, a shared animated viewport, an optional indicator and link styles, built on Reka UI.', dependencies: ['reka-ui', '@vueuse/core', '@lucide/vue', 'class-variance-authority'], registryDependencies: [dep('glass')] },
  menubar: { title: 'Menubar', description: 'Desktop-style horizontal menu bar with the same item parts and styles as the Dropdown Menu, built on Reka UI.', dependencies: ['reka-ui', '@vueuse/core', '@lucide/vue'], registryDependencies: [dep('use-elf-config'), dep('glass'), dep('dropdown-menu')] },
  sidebar: { title: 'Sidebar', description: 'Collapsible app navigation: groups, menu buttons with active state and badges, icon-collapsed mode with tooltips, rail, keyboard shortcut and an off-canvas sheet on phones, composed from Sheet, Tooltip, Separator and ScrollArea.', dependencies: ['reka-ui', '@vueuse/core', '@lucide/vue', 'class-variance-authority'], registryDependencies: [dep('use-elf-locale'), dep('glass'), dep('button'), dep('sheet'), dep('tooltip'), dep('separator'), dep('scroll-area')] },
  slider: { title: 'Slider', description: 'Single or range value slider with sizes, color variants and a vertical orientation, built on Reka UI.', dependencies: ['reka-ui', '@vueuse/core', 'class-variance-authority'], registryDependencies: [dep('use-elf-locale'), dep('glass')] },
  stepper: { title: 'Stepper', description: 'Multi-step progress and wizard header, linear or free, horizontal or vertical, built on Reka UI.', dependencies: ['reka-ui', '@vueuse/core', '@lucide/vue'] },
  'data-table': { title: 'Data Table', description: 'Table with sorting, global search, column visibility, row selection, pagination, loading and empty states and a server-driven mode, composed on Table with TanStack Table Vue.', dependencies: ['@tanstack/vue-table', '@lucide/vue'], registryDependencies: [dep('use-elf-locale'), dep('button'), dep('checkbox'), dep('dropdown-menu'), dep('empty'), dep('input'), dep('pagination'), dep('skeleton'), dep('table')] },
  'config-provider': { title: 'Config Provider', description: 'Sets the language and writing direction of every ElfUI text below it (useElfLocale), and passes them to Reka UI for date formatting.', dependencies: ['reka-ui', 'vue'], registryDependencies: [dep('use-elf-config'), dep('use-elf-locale')] },
  combobox: { title: 'Combobox', description: 'Input with a filterable list of options for single or multiple selection, with groups, clear button and empty state, built on Reka UI.', dependencies: ['reka-ui', '@vueuse/core', '@lucide/vue'], registryDependencies: [dep('use-elf-config'), dep('glass'), dep('field'), dep('use-elf-locale')] },
  command: { title: 'Command', description: 'Searchable command menu with groups, shortcuts and a dialog for a Ctrl K palette, composed on Reka UI Listbox.', dependencies: ['reka-ui', '@vueuse/core', '@lucide/vue', 'vue'], registryDependencies: [dep('dialog'), dep('glass'), dep('use-elf-locale')] },
  'number-field': { title: 'Number Field', description: 'Number input with increase and decrease buttons, min, max, step and locale-aware formatting (currency, percent, units), built on Reka UI.', dependencies: ['reka-ui', '@vueuse/core', '@lucide/vue'], registryDependencies: [dep('glass'), dep('use-elf-locale')] },
  'tags-input': { title: 'Tags Input', description: 'Chips input: add tags with Enter, a delimiter or paste, remove them with a button or Backspace, with a maximum and no duplicates, built on Reka UI.', dependencies: ['reka-ui', '@vueuse/core', '@lucide/vue'], registryDependencies: [dep('glass'), dep('use-elf-locale')] },
  'pin-input': { title: 'Pin Input', description: 'One-time code and PIN input with numeric or alphanumeric slots, masking, paste and a complete event, built on Reka UI.', dependencies: ['reka-ui', '@vueuse/core', '@lucide/vue'], registryDependencies: [dep('glass')] },
  'input-group': { title: 'Input Group', description: 'Composes an input or textarea with addons (icons, text, kbd) and compact buttons inside one bordered field. No Reka primitive.', dependencies: ['reka-ui', 'class-variance-authority'], registryDependencies: [dep('button'), dep('glass')] },
  calendar: { title: 'Calendar', description: 'Single date calendar and range calendar with locale-aware month names, min and max dates, unavailable dates and several months, built on Reka UI and @internationalized/date.', dependencies: ['reka-ui', '@vueuse/core', '@lucide/vue', '@internationalized/date'], registryDependencies: [dep('button'), dep('glass'), dep('use-elf-locale')] },
  'date-picker': { title: 'Date Picker', description: 'Button trigger that opens a popover with a calendar to pick a date or a date range, with clear button, presets slots and a glass option.', dependencies: ['reka-ui', '@vueuse/core', '@lucide/vue', '@internationalized/date'], registryDependencies: [dep('calendar'), dep('popover'), dep('button'), dep('glass'), dep('use-elf-locale')] },
  'code-block': { title: 'Code Block', description: 'Syntax-highlighted code with a file name header, copy button, line numbers, line highlighting, wrapping and a maximum height, plus a tabbed variant for several files. Shiki is an optional, lazily loaded peer.', dependencies: ['@lucide/vue', '@vueuse/core', 'shiki'], registryDependencies: [dep('use-elf-locale'), dep('glass'), dep('button'), dep('scroll-area'), dep('tabs')] },
  markdown: { title: 'Markdown', description: 'Safe Markdown renderer for user content: raw HTML off by default and sanitized when on, styled prose, external link hardening, task lists, scrolling tables and fenced code through Code Block. markdown-it and DOMPurify are optional, lazily loaded peers.', dependencies: ['@vueuse/core', 'markdown-it', 'dompurify'], registryDependencies: [dep('glass'), dep('code-block')] },
  tree: { title: 'Tree', description: 'Hierarchical list with expand and collapse, single or multiple selection, indentation guides, folder and file icons and keyboard navigation, built on Reka UI Tree.', dependencies: ['reka-ui', '@vueuse/core', '@lucide/vue'], registryDependencies: [dep('glass')] },
  splitter: { title: 'Splitter', description: 'Resizable panel groups with a keyboard-operable handle, nested groups, collapsible panels and saved layouts, built on Reka UI Splitter.', dependencies: ['reka-ui', '@vueuse/core', '@lucide/vue'], registryDependencies: [dep('glass'), dep('use-elf-locale')] },
  rating: { title: 'Rating', description: 'Star rating input with half stars, a read-only display mode, sizes and a custom icon, built on Reka UI Rating.', dependencies: ['reka-ui', '@vueuse/core', '@lucide/vue', 'class-variance-authority'], registryDependencies: [dep('use-elf-locale')] },
  timeline: { title: 'Timeline', description: 'Ordered list of events with markers, connectors, titles and times, vertical, horizontal or alternating, composed from native elements.', dependencies: ['reka-ui', 'class-variance-authority'], registryDependencies: [dep('glass'), dep('use-elf-locale')] },
  chart: { title: 'Chart', description: 'Themed line, area, bar and donut charts drawn with Unovis (loaded on demand), with a legend, tooltip, an accessible data table, locale formatting and a glass option.', dependencies: ['@vueuse/core', '@unovis/vue', '@unovis/ts'], registryDependencies: [dep('use-elf-locale'), dep('button'), dep('glass')] },
  carousel: { title: 'Carousel', description: 'Swipeable slides with previous and next buttons, dots, sizes, vertical orientation, autoplay support and keyboard control, composed on Embla Carousel (optional peer).', dependencies: ['embla-carousel-vue', '@vueuse/core', '@lucide/vue'], registryDependencies: [dep('button'), dep('glass'), dep('use-elf-locale')] },
  'file-upload': { title: 'File Upload', description: 'Dropzone or button file picker with drag and drop, type, size and count validation, image thumbnails, per-file progress and remove buttons. Composed from a native file input.', dependencies: ['@lucide/vue'], registryDependencies: [dep('button'), dep('progress'), dep('glass'), dep('use-elf-locale')] },
  autocomplete: { title: 'Autocomplete', description: 'Free-text input with suggestions where the value is what the user typed, with groups, async loading state and empty state, built on Reka UI.', dependencies: ['reka-ui', '@vueuse/core'], registryDependencies: [dep('combobox'), dep('spinner'), dep('use-elf-locale')] },
  datum: { title: 'Datum', description: 'A value shown with where it comes from: source, measurement time and method in an accessible popover, with a visible stale marker.', dependencies: ['reka-ui', '@lucide/vue'], registryDependencies: [dep('popover'), dep('visually-hidden'), dep('use-elf-locale')] },
  meter: { title: 'Meter', description: 'A measurement within a known range with low, high and optimum zones (role=meter), a zone-coloured fill and the zone announced in text.', dependencies: ['class-variance-authority'], registryDependencies: [dep('use-elf-locale')] },
  'status-glyph': { title: 'Status Glyph', description: 'A state shown by shape, colour and text together (ok, warning, error, info, pending, unknown), with an optional polite live announcement.', dependencies: ['reka-ui', 'class-variance-authority'], registryDependencies: [dep('visually-hidden'), dep('use-elf-locale')] },
  'bullet-chart': { title: 'Bullet Chart', description: 'One measure against a target and qualitative ranges in a single plain SVG bar, with a generated text alternative and no chart dependency.', dependencies: [], registryDependencies: [dep('use-elf-locale'), dep('visually-hidden')] },
  'image-compare': { title: 'Image Compare', description: 'Two images on top of each other with a divider you drag left and right (or up and down) to compare them; an accessible slider with arrow-key steps.', dependencies: ['reka-ui', '@lucide/vue'], registryDependencies: [dep('use-elf-locale')] },
  tally: { title: 'Tally', description: 'A counter with large tap targets, press-and-hold repeat, optional haptic feedback and an undo history, built on the Reka UI Number Field.', dependencies: ['reka-ui', 'class-variance-authority', '@lucide/vue'], registryDependencies: [dep('button'), dep('number-field'), dep('visually-hidden'), dep('use-elf-locale')] },
  'hold-button': { title: 'Hold Button', description: 'Press and hold to confirm a risky action without a dialog: a ring fills while held, with keyboard hold and a press-twice fallback for people who cannot hold.', dependencies: ['class-variance-authority'], registryDependencies: [dep('button'), dep('visually-hidden'), dep('use-elf-locale')] },
  sparkline: { title: 'Sparkline', description: 'Word-sized trend as a line, bar or win-loss graphic in plain SVG, with marked last, lowest and highest points, a generated summary sentence and an optional data table.', dependencies: [], registryDependencies: [dep('use-elf-locale'), dep('visually-hidden')] },
  footnote: { title: 'Footnote', description: 'Auto-numbered footnotes with a references list and back-links (doc-noteref, doc-endnotes, doc-backlink), numbered in document order by an ElfNotes scope.', dependencies: [], registryDependencies: [dep('use-elf-locale'), dep('visually-hidden')] },
  sidenote: { title: 'Sidenote', description: 'A margin note beside the paragraph it belongs to from the lg breakpoint, and an inline toggle below it. The marker is tied to the note with aria-describedby.', dependencies: ['@vueuse/core'], registryDependencies: [dep('use-elf-locale'), dep('visually-hidden'), dep('footnote')] },
  diff: { title: 'Diff', description: 'Render-only difference between two texts, inline or side by side, by word or by line, with ins and del elements, hidden added and removed text and +/- glyphs.', dependencies: [], registryDependencies: [dep('use-elf-locale'), dep('visually-hidden')] },
  'annotated-image': { title: 'Annotated Image', description: 'An image or inline diagram with numbered hotspot buttons positioned in percentages, arrow-key movement, a popover for the active note and a note list that carries the notes on small screens.', dependencies: [], registryDependencies: [dep('aspect-ratio'), dep('popover'), dep('visually-hidden'), dep('use-elf-locale')] },
  'print-page': { title: 'Print Page', description: 'An A4 or Letter page frame that looks like paper on screen and prints on the same paper size, with header and footer slots that repeat on every printed page and page numbers.', dependencies: [], registryDependencies: [dep('use-elf-locale')] },
  link: { title: 'Link', description: 'Always-underlined text link with inline, muted and standalone variants, router support through as, and new-tab links that add rel, an icon and visually hidden text.', dependencies: ['reka-ui', 'class-variance-authority', '@lucide/vue'], registryDependencies: [dep('use-elf-locale')] },
  bracket: { title: 'Bracket', description: 'Single and double elimination tournament brackets as nested labelled lists with seeds, scores, winners, byes, unplayed matches, a highlighted participant path, arrow-key movement between matches and horizontal scrolling on small screens.', dependencies: ['class-variance-authority'], registryDependencies: [dep('use-elf-locale'), dep('scroll-area')] },
  'event-timeline': { title: 'Event Timeline', description: 'A time scrubber (Slider) with event markers as buttons, optionally kept in sync with an audio or video element; zoomable, with jump keys between events.', dependencies: ['class-variance-authority'], registryDependencies: [dep('slider'), dep('use-elf-locale')] },
  logbook: { title: 'Logbook', description: 'A feed of timestamped entries with author, tags, optional day or custom grouping and a composer (Ctrl/Cmd+Enter submits); follows the ARIA feed pattern.', dependencies: ['class-variance-authority'], registryDependencies: [dep('badge'), dep('button'), dep('empty'), dep('textarea'), dep('use-elf-locale')] },
  'unit-input': { title: 'Unit Input', description: 'A number in a base unit shown in a chosen unit, converted for display only, formatted for the locale, with the unit in the accessible name.', dependencies: ['class-variance-authority'], registryDependencies: [dep('number-field'), dep('select'), dep('use-elf-locale')] },
  'rank-list': { title: 'Rank List', description: 'An ordered list ranked by pointer drag, Alt+Arrow keys or move buttons, with every move announced in a live region. No drag-and-drop dependency.', dependencies: ['class-variance-authority', '@lucide/vue'], registryDependencies: [dep('button'), dep('use-elf-locale')] },
  'button-group': { title: 'Button Group', description: 'Joins buttons, inputs and selects into one control, horizontal or vertical, with a separator and a text part.', dependencies: ['reka-ui', 'class-variance-authority', '@vueuse/core'], registryDependencies: [dep('separator')] },
  item: { title: 'Item', description: 'A flexible row for lists: media, title, description, actions, header and footer, with list semantics.', dependencies: ['reka-ui', 'class-variance-authority', '@vueuse/core'], registryDependencies: [dep('separator')] },
  'native-select': { title: 'Native Select', description: 'A styled native select with v-model, options and option groups, wired into Field.', dependencies: ['class-variance-authority', '@vueuse/core', '@lucide/vue'], registryDependencies: [dep('field')] },
}

const items: unknown[] = [
  {
    name: 'utils',
    type: 'registry:lib',
    title: 'cn utility',
    description: 'clsx + tailwind-merge class helper.',
    dependencies: ['clsx', 'tailwind-merge'],
    files: [{ path: 'registry/_generated/lib/utils.ts', type: 'registry:lib', target: 'lib/utils.ts' }],
  },
  {
    name: 'glass',
    type: 'registry:lib',
    title: 'Glass classes',
    description: 'glassClasses: the frosted-glass utility string used by the glass prop of ElfUI components (cards, buttons, overlays, menus, fields and more).',
    files: [{ path: 'registry/_generated/lib/glass.ts', type: 'registry:lib', target: 'lib/glass.ts' }],
  },
  {
    name: 'elf-themes',
    type: 'registry:lib',
    title: 'Theme names',
    description: 'The names of the shipped themes (elfThemes, ElfTheme, isElfTheme).',
    files: [{ path: 'registry/_generated/lib/themes.ts', type: 'registry:lib', target: 'lib/themes.ts' }],
  },
  {
    name: 'use-elf-theme',
    type: 'registry:lib',
    title: 'useElfTheme',
    description: 'SSR-safe composable and createElfTheme() plugin to read, set and persist the active theme.',
    dependencies: ['vue'],
    registryDependencies: [dep('elf-themes')],
    files: [{ path: 'registry/_generated/lib/use-elf-theme.ts', type: 'registry:lib', target: 'lib/use-elf-theme.ts' }],
  },
  {
    name: 'use-elf-locale',
    type: 'registry:lib',
    title: 'useElfLocale',
    description: 'Built-in English and Turkish messages, defineElfLocale() for other languages, and the useElfLocale() composable every ElfUI component reads its texts from.',
    dependencies: ['vue'],
    files: [{ path: 'registry/_generated/lib/use-elf-locale.ts', type: 'registry:lib', target: 'lib/use-elf-locale.ts' }],
  },
  {
    name: 'use-elf-config',
    type: 'registry:lib',
    title: 'useElfConfig',
    description: 'Global defaults read by every overlay: the teleport target (portalTo) and the tooltip delay, provided by ElfConfigProvider.',
    dependencies: ['vue'],
    files: [{ path: 'registry/_generated/lib/use-elf-config.ts', type: 'registry:lib', target: 'lib/use-elf-config.ts' }],
  },
]

for (const [name, m] of Object.entries(meta)) {
  const srcDir = join(root, 'src/components', name)
  const dstDir = join(out, 'ui', name)
  mkdirSync(dstDir, { recursive: true })
  const files = readdirSync(srcDir, { withFileTypes: true })
    .filter(e => e.isFile() && !e.name.endsWith('.test.ts'))
    .map(e => e.name)
    .sort((a, b) => (a < b ? -1 : a > b ? 1 : 0)) // code-point order: readdir order differs per filesystem
  for (const f of files) {
    writeFileSync(join(dstDir, f), rewrite(readFileSync(join(srcDir, f), 'utf8')))
  }
  items.push({
    name,
    type: 'registry:ui',
    title: m.title,
    description: m.description,
    dependencies: m.dependencies,
    registryDependencies: [dep('utils'), ...(m.registryDependencies ?? [])],
    files: files.map(f => ({ path: `registry/_generated/ui/${name}/${f}`, type: 'registry:ui' })),
  })
}

// Theme tokens and Tailwind mappings, copied into the project as plain CSS.
mkdirSync(join(out, 'css'), { recursive: true })
const styles = readFileSync(join(root, 'src/styles.css'), 'utf8').replace(/^@source .*\n\n?/gm, '')
writeFileSync(join(out, 'css', 'elf.css'), styles)
cpSync(join(root, 'src/themes'), join(out, 'css', 'themes'), { recursive: true })
items.push({
  name: 'elf-theme',
  type: 'registry:file',
  title: 'Elf theme',
  description: `Tailwind v4 token mappings and the theme files (${elfThemes.join(', ')}). Import elf.css after tailwindcss.`,
  files: [
    { path: 'registry/_generated/css/elf.css', type: 'registry:file', target: 'assets/css/elf/elf.css' },
    ...elfThemes.map(theme => ({ path: `registry/_generated/css/themes/${theme}.css`, type: 'registry:file', target: `assets/css/elf/themes/${theme}.css` })),
  ],
})

writeFileSync(
  join(root, 'registry.json'),
  `${JSON.stringify({ $schema: 'https://shadcn-vue.com/schema/registry.json', name: 'elf', homepage: 'https://xouyi.github.io/elfUI/', items }, null, 2)}\n`,
)
console.log(`registry.json: ${items.length} items`)
