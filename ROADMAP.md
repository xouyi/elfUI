# ElfUI Roadmap

This is the plan for taking ElfUI from the current six components to a complete, professional component library at v1.0. It is the working document for contributors: every entry names the primitive it builds on, how it is made accessible, what it depends on, and which Novatron screens need it. The order inside each milestone is the build order.

Status legend: **shipped (vX.Y.Z)** (released in that version), **shipped (unreleased, vX.Y)** (merged, not yet released), **planned** (not started). Complexity: **S** (about a day, single file), **M** (a few days, several parts or non-trivial behaviour), **L** (a week or more, composed behaviour or third-party dependency).

## Contents

- [Where we are](#where-we-are)
- [Principles](#principles)
- [Milestones at a glance](#milestones-at-a-glance)
- [Milestone details](#milestone-details)
- [1.x: distinctive and honest](#1x-distinctive-and-honest)
- [Novatron composites and where they belong](#novatron-composites-and-where-they-belong)
- [Explicitly out of scope](#explicitly-out-of-scope)
- [Definition of Done](#definition-of-done-per-component)
- [Release rules](#release-rules)
- [Sources surveyed](#sources-surveyed)

## Where we are

Shipped in 0.2.0: **Button, Input, Badge, Card, Dialog, Tabs**, the `elf` (black with violet accents) and `nova` (gold, 0px radius) themes, the Nuxt module, the shadcn-vue registry and `llms.txt`. Built on Reka UI 2.11, class-variance-authority, tailwind-merge and Tailwind CSS v4.

Reka UI 2.11 (the version in this repo) already ships primitives for almost everything below: Accordion, AlertDialog, AspectRatio, Autocomplete, Avatar, Calendar, Checkbox, Collapsible, Combobox, ContextMenu, DatePicker, DateRangePicker, Dialog, Drawer, DropdownMenu, Editable, Field, Form, HoverCard, Label, Listbox, Menubar, NavigationMenu, NumberField, Pagination, PinInput, Popover, Progress, RadioGroup, RangeCalendar, Rating, ScrollArea, Select, Separator, Slider, Splitter, Stepper, Switch, Tabs, TagsInput, TimeField, Toast, Toggle, ToggleGroup, Toolbar, Tooltip, Tree and VisuallyHidden. What it does not provide, and ElfUI must compose itself, is Table, Data Table, Sidebar, Breadcrumb, Command (partly), Chart, Code Block, Skeleton, Spinner, Alert, Empty, Kbd, Input Group, File Upload and the toast queue.

**Totals:** 66 planned entries (components, utilities and one layout decision) across the milestones v0.3 to v0.10, plus the v1.0 stabilisation release. With the 6 shipped components, ElfUI covers the shadcn-vue catalogue except Button Group, Item, Native Select, Typography and Resizable naming differences (Resizable is `ElfSplitter`; Sonner is replaced by `ElfToaster`), plus the Reka primitives we consider useful and the Novatron composites. Button Group, Item and Native Select are candidates for v1.x.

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
10. **Right-to-left and locale.** Components must not assume left-to-right or English. Date, number and list components take a `locale` and are tested with Turkish (`tr-TR`) since all Novatron apps use Turkish copy. Strings inside components (such as "Close") are props or slots with English defaults.

## Milestones at a glance

| Milestone | Theme | Components | Complexity (S/M/L) |
| :--- | :--- | ---: | :--- |
| v0.3 | Form and feedback foundations | 16 | 14 / 2 / 0 |
| v0.4 | Overlays and disclosure | 11 | 7 / 4 / 0 |
| v0.5 | Navigation and data display | 12 | 6 / 4 / 2 |
| v0.6 | Glass option and Slider (shipped in 0.6.0; Slider moved up from the inputs milestone) | 1 | 0 / 1 / 0 |
| v0.7 | Advanced inputs and i18n | 10 | 3 / 3 / 4 |
| v0.8 | Rich display | 8 | 2 / 4 / 2 |
| v0.9 | Layout and utilities | 4 | 3 / 1 / 0 |
| v0.10 | App-level composites | 4 | 0 / 2 / 2 |
| v1.0 | Stabilisation (shipped in 1.0.0: library only) | 0 | API freeze, accessibility docs, upgrade and migration guides; app migration follows in 1.x |
| v1.1 to v1.6 | Distinctive and honest (see [1.x](#1x-distinctive-and-honest)) | 19 (12 shipped) | Anti-slop guide and tooling, editorial and field components |
| **Total** | | **66** | |

Why this order: v0.3 delivers the form primitives every screen uses and the feedback states (loading, error, progress). v0.4 replaces the three hand-rolled overlay patterns (confirm dialog, sheet, toast host). v0.5 delivers the admin table stack that is duplicated verbatim in courses and stock. v0.6 delivers the inputs that are most costly to hand-roll. v0.7 to v0.9 are content-heavy or optional.

## Milestone details

### v0.3: Form and feedback foundations

Everything needed to build a complete, accessible form and give basic feedback. Unblocks the first Novatron migration (stock add/edit flows, courses admin forms).

#### ElfVisuallyHidden

- **Purpose:** Hide content visually while keeping it available to assistive technology.
- **Built on:** VisuallyHidden
- **Key props, variants and parts:** `as`, `asChild`.
- **Accessibility:** Native semantics; no dedicated APG pattern (Visually hidden content). Keyboard and ARIA covered by the Definition of Done.
- **Depends on:** none
- **Complexity:** S
- **Novatron screens:** courses `AdminTable` captions, `AdminFilterBar` labels (`cx-visually-hidden`).
- **Status:** shipped (v0.3.0)

#### ElfLabel

- **Purpose:** Accessible label bound to a control.
- **Built on:** Label
- **Key props, variants and parts:** `for`, `as`; disabled styling via `peer`.
- **Accessibility:** Native semantics; no dedicated APG pattern (Label (HTML)). Keyboard and ARIA covered by the Definition of Done.
- **Depends on:** none
- **Complexity:** S
- **Novatron screens:** Every form in stock, courses, forum.
- **Status:** shipped (v0.3.0)

#### ElfField

- **Purpose:** Composed form row: label, control slot, description, error message, required marker; wires `id`, `aria-describedby`, `aria-invalid`.
- **Built on:** composed (Label + native or Elf control)
- **Key props, variants and parts:** `label`, `description`, `error`, `required`, `orientation: vertical | horizontal`; sub-parts `ElfFieldLabel`, `ElfFieldDescription`, `ElfFieldError`.
- **Accessibility:** Native semantics; no dedicated APG pattern (Forms). Keyboard and ARIA covered by the Definition of Done.
- **Depends on:** ElfLabel
- **Complexity:** M
- **Novatron screens:** stock `WishlistForm`, `ItemEditSheet`; courses `CourseForm`, `AssignmentForm`; forum `PostForm`, `ProfileEditForm`.
- **Status:** shipped (v0.3.0)

#### ElfTextarea

- **Purpose:** Multi-line text input with optional auto-grow.
- **Built on:** composed (native `textarea`)
- **Key props, variants and parts:** `v-model`, `autoResize`, `rows`, `maxlength`, `invalid`; same size scale as `ElfInput`.
- **Accessibility:** Native semantics; no dedicated APG pattern (Forms). Keyboard and ARIA covered by the Definition of Done.
- **Depends on:** none
- **Complexity:** S
- **Novatron screens:** forum `PostForm`, `CommentForm`; courses `AssignmentForm`, `CourseChat`.
- **Status:** shipped (v0.3.0)

#### ElfCheckbox

- **Purpose:** Binary or indeterminate selection.
- **Built on:** Checkbox
- **Key props, variants and parts:** `v-model` (`boolean | 'indeterminate'`), `disabled`, `required`, `value` (group mode).
- **Accessibility:** WAI-ARIA pattern: [Checkbox](https://www.w3.org/WAI/ARIA/apg/patterns/checkbox/). Keyboard table and roles documented on the component page; Reka provides the interaction model.
- **Depends on:** ElfLabel
- **Complexity:** S
- **Novatron screens:** courses `AudiencePicker`, admin tables (row select); stock filters.
- **Status:** shipped (v0.4.0)

#### ElfRadioGroup

- **Purpose:** Single selection among a small set; `ElfRadioGroupItem`.
- **Built on:** RadioGroup
- **Key props, variants and parts:** `v-model`, `orientation`, `disabled`, item `value`.
- **Accessibility:** WAI-ARIA pattern: [Radio group](https://www.w3.org/WAI/ARIA/apg/patterns/radio/). Keyboard table and roles documented on the component page; Reka provides the interaction model.
- **Depends on:** ElfLabel
- **Complexity:** S
- **Novatron screens:** courses `CourseRulesCard`; stock `WishlistForm` priority.
- **Status:** shipped (v0.4.0)

#### ElfSwitch

- **Purpose:** On/off setting that applies immediately.
- **Built on:** Switch
- **Key props, variants and parts:** `v-model`, `disabled`, `size: sm | default`.
- **Accessibility:** WAI-ARIA pattern: [Switch](https://www.w3.org/WAI/ARIA/apg/patterns/switch/). Keyboard table and roles documented on the component page; Reka provides the interaction model.
- **Depends on:** ElfLabel
- **Complexity:** S
- **Novatron screens:** courses `CourseRulesCard`, `ChatAdmin`; HQ settings.
- **Status:** shipped (v0.4.0)

#### ElfSelect

- **Purpose:** Single-choice dropdown for 5 to ~20 options (not searchable).
- **Built on:** Select
- **Key props, variants and parts:** `v-model`, `placeholder`, `disabled`; parts `Trigger`, `Content`, `Item`, `Group`, `Label`, `Separator`; `size`.
- **Accessibility:** WAI-ARIA pattern: [Listbox / select-only combobox](https://www.w3.org/WAI/ARIA/apg/patterns/combobox/examples/combobox-select-only/). Keyboard table and roles documented on the component page; Reka provides the interaction model.
- **Depends on:** ElfLabel, ElfField
- **Complexity:** M
- **Novatron screens:** stock location and category pickers; courses `AdminFilterBar` filters; scout forms.
- **Status:** shipped (v0.4.0)

#### ElfSeparator

- **Purpose:** Horizontal or vertical divider.
- **Built on:** Separator
- **Key props, variants and parts:** `orientation`, `decorative`.
- **Accessibility:** Native semantics; no dedicated APG pattern (Separator role). Keyboard and ARIA covered by the Definition of Done.
- **Depends on:** none
- **Complexity:** S
- **Novatron screens:** `AdminSection`, sidebars, menus.
- **Status:** shipped (v0.3.0)

#### ElfSpinner

- **Purpose:** Indeterminate busy indicator.
- **Built on:** composed (SVG)
- **Key props, variants and parts:** `size`, `label` (announced via `role=status`).
- **Accessibility:** Native semantics; no dedicated APG pattern (Status role). Keyboard and ARIA covered by the Definition of Done.
- **Depends on:** ElfVisuallyHidden
- **Complexity:** S
- **Novatron screens:** Buttons in loading state; page loaders everywhere.
- **Status:** shipped (v0.3.0)

#### ElfSkeleton

- **Purpose:** Placeholder block while content loads.
- **Built on:** composed
- **Key props, variants and parts:** `class` only; `aria-hidden`, respects reduced motion.
- **Accessibility:** Native semantics; no dedicated APG pattern (Busy state). Keyboard and ARIA covered by the Definition of Done.
- **Depends on:** none
- **Complexity:** S
- **Novatron screens:** courses/stock `AdminSkeleton`, `ax-skel`.
- **Status:** shipped (v0.3.0)

#### ElfAlert

- **Purpose:** Inline, persistent message: `default`, `info`, `success`, `warning`, `destructive`; parts `Title`, `Description`.
- **Built on:** composed
- **Key props, variants and parts:** `variant`, optional icon slot, optional dismiss.
- **Accessibility:** WAI-ARIA pattern: [Alert](https://www.w3.org/WAI/ARIA/apg/patterns/alert/). Keyboard table and roles documented on the component page; Reka provides the interaction model.
- **Depends on:** none
- **Complexity:** S
- **Novatron screens:** `AdminErrorBox` in courses/stock; form-level errors.
- **Status:** shipped (v0.4.0)

#### ElfProgress

- **Purpose:** Determinate or indeterminate progress bar.
- **Built on:** Progress
- **Key props, variants and parts:** `v-model`, `max`, `variant`, `indeterminate`.
- **Accessibility:** WAI-ARIA pattern: [Meter / progressbar role](https://www.w3.org/WAI/ARIA/apg/patterns/meter/). Keyboard table and roles documented on the component page; Reka provides the interaction model.
- **Depends on:** none
- **Complexity:** S
- **Novatron screens:** courses `ProgressBar`, `CourseCard`, lesson progress.
- **Status:** shipped (v0.4.0)

#### ElfAvatar

- **Purpose:** User image with initials fallback; `ElfAvatarGroup`.
- **Built on:** Avatar
- **Key props, variants and parts:** `src`, `alt`, `fallback`, `size`, `shape` (square default; `rounded` only in elf theme).
- **Accessibility:** Native semantics; no dedicated APG pattern (Image alt text). Keyboard and ARIA covered by the Definition of Done.
- **Depends on:** none
- **Complexity:** S
- **Novatron screens:** forum `UserAvatar`, comments, profile; HQ member lists.
- **Status:** shipped (v0.4.0)

#### ElfGradientText

- **Purpose:** Inline gradient text for headings and short emphasis.
- **Built on:** Primitive
- **Key props, variants and parts:** `variant` (`brand`, `aurora`, `sunset`, `forest`), `from`, `via`, `to`, `direction`, `animate`.
- **Accessibility:** Native semantics; no dedicated APG pattern (real text, selectable). `forced-colors` falls back to `CanvasText`; preset stops are contrast-tested on every theme; `animate` honours `prefers-reduced-motion`.
- **Depends on:** none
- **Complexity:** S
- **Novatron screens:** Marketing and landing headings (not required by current apps).
- **Status:** shipped (v0.4.0)

#### ElfKbd

- **Purpose:** Keyboard key hint.
- **Built on:** composed (`kbd`)
- **Key props, variants and parts:** `class`; `ElfKbdGroup`.
- **Accessibility:** Native semantics; no dedicated APG pattern (Keyboard interface). Keyboard and ARIA covered by the Definition of Done.
- **Depends on:** none
- **Complexity:** S
- **Novatron screens:** Command palette hints, docs, courses `QuickSearch`.
- **Status:** shipped (v0.3.0)

#### useElfTheme

- **Purpose:** Composable to read and set the active theme (`elf`, `nova`) and persist it; works with and without Nuxt.
- **Built on:** utility
- **Key props, variants and parts:** `theme`, `setTheme`, `cycle`, `toggle`, `themes`; options `themes`, `defaultTheme`, `initial`, `storage` (`cookie` | `localStorage` | `none`), `storageKey`; `elfThemeBootScript()` for no-flash loads. Zero-argument use: the Nuxt module options `themes`/`persist` or the `createElfTheme()` Vue plugin supply the defaults.
- **Accessibility:** Native semantics; no dedicated APG pattern. Keyboard and ARIA covered by the Definition of Done.
- **Depends on:** none
- **Complexity:** S
- **Novatron screens:** Docs site switcher; every app that exposes a theme choice.
- **Status:** shipped (v0.4.0); `toggle()`, module `persist` option and `createElfTheme()` shipped (v0.5.0)

#### ElfThemeSwitcher

- **Purpose:** Ready-made control to switch themes, driven by `useElfTheme`.
- **Built on:** composed (`select`, `button`, Reka UI RadioGroup)
- **Key props, variants and parts:** `variant` (`select` | `buttons` | `toggle`), `label`, `labels`, `themes`, `class`.
- **Accessibility:** WAI-ARIA Radio Group (`buttons`), Select-only Combobox (`select`), plain button (`toggle`). Keyboard and ARIA covered by the Definition of Done.
- **Depends on:** `select`, `button`, `useElfTheme`
- **Complexity:** S
- **Novatron screens:** Docs site switcher; every app that exposes a theme choice.
- **Status:** shipped (v0.5.0)

### v0.4: Overlays and disclosure

Floating surfaces, menus and the first feedback surface that appears over the page. Replaces hand-built sheets, confirm dialogs and toast hosts in every app.

#### ElfTooltip

- **Purpose:** Short non-interactive hint on hover or focus; `ElfTooltipProvider` shared delay.
- **Built on:** Tooltip
- **Key props, variants and parts:** `side`, `align`, `delayDuration`, `disableHoverableContent`.
- **Accessibility:** WAI-ARIA pattern: [Tooltip](https://www.w3.org/WAI/ARIA/apg/patterns/tooltip/). Keyboard table and roles documented on the component page; Reka provides the interaction model.
- **Depends on:** none
- **Complexity:** S
- **Novatron screens:** Icon buttons in `AppNav`, `MobileTopBar`, row actions.
- **Status:** shipped (v0.4.0)

#### ElfPopover

- **Purpose:** Anchored interactive panel.
- **Built on:** Popover
- **Key props, variants and parts:** `v-model:open`, `side`, `align`, `modal`; parts `Trigger`, `Content`, `Anchor`.
- **Accessibility:** WAI-ARIA pattern: [Dialog (non-modal)](https://www.w3.org/WAI/ARIA/apg/patterns/dialog-modal/). Keyboard table and roles documented on the component page; Reka provides the interaction model.
- **Depends on:** none
- **Complexity:** M
- **Novatron screens:** courses `AdminFilterBar` extra filters; stock filters.
- **Status:** shipped (v0.4.0)

#### ElfHoverCard

- **Purpose:** Rich preview on hover for sighted pointer users (never the only way to reach content).
- **Built on:** HoverCard
- **Key props, variants and parts:** `openDelay`, `closeDelay`, `side`.
- **Accessibility:** WAI-ARIA pattern: [Disclosure](https://www.w3.org/WAI/ARIA/apg/patterns/disclosure/). Keyboard table and roles documented on the component page; Reka provides the interaction model.
- **Depends on:** ElfPopover (shared styles)
- **Complexity:** S
- **Novatron screens:** forum author cards in `CommentNode`, `PostCard`.
- **Status:** shipped (v0.4.0)

#### ElfDropdownMenu

- **Purpose:** Action menu opened from a button; items, checkbox items, radio items, sub-menus, shortcuts.
- **Built on:** DropdownMenu
- **Key props, variants and parts:** `v-model:open`, parts `Trigger`, `Content`, `Item`, `CheckboxItem`, `RadioItem`, `Label`, `Separator`, `Sub`, `Shortcut`.
- **Accessibility:** WAI-ARIA pattern: [Menu button](https://www.w3.org/WAI/ARIA/apg/patterns/menu-button/). Keyboard table and roles documented on the component page; Reka provides the interaction model.
- **Depends on:** ElfKbd, ElfSeparator
- **Complexity:** M
- **Novatron screens:** Row action menus in `AdminTable`; stock `ItemRow` actions; user menu in nav.
- **Status:** shipped (v0.4.0)

#### ElfContextMenu

- **Purpose:** Right-click and long-press menu.
- **Built on:** ContextMenu
- **Key props, variants and parts:** Same part set as Dropdown Menu; `modal`.
- **Accessibility:** WAI-ARIA pattern: [Menu](https://www.w3.org/WAI/ARIA/apg/patterns/menu/). Keyboard table and roles documented on the component page; Reka provides the interaction model.
- **Depends on:** ElfDropdownMenu (shared styles)
- **Complexity:** S
- **Novatron screens:** stock item list rows (optional); HQ member rows.
- **Status:** shipped (v0.4.0)

#### ElfAlertDialog

- **Purpose:** Modal that demands a decision (destructive confirmation).
- **Built on:** AlertDialog
- **Key props, variants and parts:** `v-model:open`, parts `Trigger`, `Content`, `Title`, `Description`, `Action`, `Cancel`; `variant: default | destructive`.
- **Accessibility:** WAI-ARIA pattern: [Alert and message dialogs](https://www.w3.org/WAI/ARIA/apg/patterns/alertdialog/). Keyboard table and roles documented on the component page; Reka provides the interaction model.
- **Depends on:** ElfButton
- **Complexity:** S
- **Novatron screens:** courses/stock `ConfirmDialog`; forum `ReasonDialog`.
- **Status:** shipped (v0.4.0)

#### ElfSheet

- **Purpose:** Edge-anchored modal panel (`top`, `right`, `bottom`, `left`); bottom variant is the mobile pattern.
- **Built on:** Dialog (Drawer for drag-to-dismiss variant)
- **Key props, variants and parts:** `v-model:open`, `side`, `size`; parts `Trigger`, `Content`, `Header`, `Footer`, `Title`, `Description`.
- **Accessibility:** WAI-ARIA pattern: [Dialog (modal)](https://www.w3.org/WAI/ARIA/apg/patterns/dialog-modal/). Keyboard table and roles documented on the component page; Reka provides the interaction model.
- **Depends on:** ElfDialog internals, ElfButton
- **Complexity:** M
- **Novatron screens:** stock `ui/Sheet`, `QuantitySheet`, `ItemEditSheet`; mobile filter panels.
- **Status:** shipped (v0.4.0)

#### ElfToaster + useToast

- **Purpose:** Transient notifications queue with `toast()`, `toast.success()`, `toast.promise()`, actions, dismiss; one `<ElfToaster />` per app.
- **Built on:** Toast (Reka) as the viewport and a11y base; queue implemented in Elf
- **Key props, variants and parts:** `toast(message, { description, variant, duration, action })`, `position`, `limit`.
- **Accessibility:** WAI-ARIA pattern: [Alert (live region)](https://www.w3.org/WAI/ARIA/apg/patterns/alert/). Keyboard table and roles documented on the component page; Reka provides the interaction model.
- **Depends on:** ElfAlert (styles), ElfButton
- **Complexity:** M
- **Novatron screens:** courses/stock/forum `ToastHost` plus each app's `useToast`.
- **Status:** shipped (v0.4.0)

#### ElfCollapsible

- **Purpose:** Single show/hide region.
- **Built on:** Collapsible
- **Key props, variants and parts:** `v-model:open`, `disabled`.
- **Accessibility:** WAI-ARIA pattern: [Disclosure](https://www.w3.org/WAI/ARIA/apg/patterns/disclosure/). Keyboard table and roles documented on the component page; Reka provides the interaction model.
- **Depends on:** none
- **Complexity:** S
- **Novatron screens:** courses `LessonOutline`, filter groups.
- **Status:** shipped (v0.4.0)

#### ElfAccordion

- **Purpose:** Stacked collapsible sections; `single` or `multiple`.
- **Built on:** Accordion
- **Key props, variants and parts:** `type`, `collapsible`, `v-model`, item `value`.
- **Accessibility:** WAI-ARIA pattern: [Accordion](https://www.w3.org/WAI/ARIA/apg/patterns/accordion/). Keyboard table and roles documented on the component page; Reka provides the interaction model.
- **Depends on:** ElfCollapsible styles
- **Complexity:** S
- **Novatron screens:** courses `CourseRulesCard`; docs FAQ; settings pages.
- **Status:** shipped (v0.4.0)

#### ElfScrollArea

- **Purpose:** Styled overflow container with cross-browser scrollbars.
- **Built on:** ScrollArea
- **Key props, variants and parts:** `type`, `orientation`, `scrollHideDelay`.
- **Accessibility:** Native semantics; no dedicated APG pattern. Keyboard and ARIA covered by the Definition of Done.
- **Depends on:** none
- **Complexity:** S
- **Novatron screens:** courses `LessonShell` TOC, chat panel, command list.
- **Status:** shipped (v0.4.0)

### v0.5: Navigation and data display

The structure of an application: navigation chrome, tables, and the dashboard primitives the admin screens repeat.

#### ElfBreadcrumb

- **Purpose:** Hierarchical location trail with ellipsis collapse.
- **Built on:** composed (Primitive)
- **Key props, variants and parts:** parts `List`, `Item`, `Link` (`asChild` for router links), `Page`, `Separator`, `Ellipsis`.
- **Accessibility:** WAI-ARIA pattern: [Breadcrumb](https://www.w3.org/WAI/ARIA/apg/patterns/breadcrumb/). Keyboard table and roles documented on the component page; Reka provides the interaction model.
- **Depends on:** ElfDropdownMenu (ellipsis)
- **Complexity:** S
- **Novatron screens:** courses `LessonShell`, admin page headers (`AdminPageHeader`); stock locations.
- **Status:** shipped (v0.5.0)

#### ElfPagination

- **Purpose:** Page navigation with page numbers, ellipsis, prev/next; `ElfSimplePagination` for prev/next only.
- **Built on:** Pagination
- **Key props, variants and parts:** `v-model:page`, `total`, `itemsPerPage`, `siblingCount`, `showEdges`.
- **Accessibility:** Native semantics; no dedicated APG pattern (Landmark navigation). Keyboard and ARIA covered by the Definition of Done.
- **Depends on:** ElfButton
- **Complexity:** S
- **Novatron screens:** courses/stock `AdminPagination`.
- **Status:** shipped (v0.5.0)

#### ElfToggleGroup / ElfToggle

- **Purpose:** Pressable toggle(s); `single` or `multiple`; replaces filter chips.
- **Built on:** Toggle, ToggleGroup
- **Key props, variants and parts:** `type`, `v-model`, `variant: default | outline`, `size`.
- **Accessibility:** WAI-ARIA pattern: [Button (toggle)](https://www.w3.org/WAI/ARIA/apg/patterns/button/). Keyboard table and roles documented on the component page; Reka provides the interaction model.
- **Depends on:** ElfButton styles
- **Complexity:** S
- **Novatron screens:** courses/stock `AdminChips`; forum feed sort; `UpvoteButton`.
- **Status:** shipped (v0.5.0)

#### ElfTable

- **Purpose:** Semantic styled table: parts `Table`, `Header`, `Body`, `Footer`, `Row`, `Head`, `Cell`, `Caption`; responsive stacked-card mode below `sm`.
- **Built on:** composed (native `table`)
- **Key props, variants and parts:** `caption` required (visually hidden allowed), `stackOnMobile`, sticky header, `density`.
- **Accessibility:** WAI-ARIA pattern: [Table](https://www.w3.org/WAI/ARIA/apg/patterns/table/). Keyboard table and roles documented on the component page; Reka provides the interaction model.
- **Depends on:** ElfVisuallyHidden
- **Complexity:** M
- **Novatron screens:** courses/stock `AdminTable`; activity logs; HQ audit log.
- **Status:** shipped (v0.5.0)

#### ElfDataTable

- **Purpose:** Table with sorting, filtering, column visibility, row selection, pagination and loading/empty states (headless logic via TanStack Table Vue).
- **Built on:** composed (`@tanstack/vue-table`) on ElfTable
- **Key props, variants and parts:** `columns`, `data`, `rowKey`, `loading`, `v-model:sorting`, `v-model:selection`, `pageSize`, server-driven mode (`manual*` flags), `#cell-<key>`, `#actions`, `#empty`.
- **Accessibility:** WAI-ARIA pattern: [Grid / sortable table](https://www.w3.org/WAI/ARIA/apg/patterns/table/). Keyboard table and roles documented on the component page; Reka provides the interaction model.
- **Depends on:** ElfTable, ElfPagination, ElfCheckbox, ElfDropdownMenu, ElfInput, ElfSkeleton, ElfEmpty
- **Complexity:** L
- **Novatron screens:** courses `AdminTable` + `AdminFilterBar` + `AdminPagination` combined; stock `admin/*`; HQ members, audit log.
- **Status:** shipped (v0.5.0)

#### ElfEmpty

- **Purpose:** Empty state: icon, title, description, action.
- **Built on:** composed
- **Key props, variants and parts:** parts `Header`, `Media`, `Title`, `Description`, `Content`.
- **Accessibility:** Native semantics; no dedicated APG pattern. Keyboard and ARIA covered by the Definition of Done.
- **Depends on:** ElfButton
- **Complexity:** S
- **Novatron screens:** courses/stock `AdminEmpty`; search with no results.
- **Status:** shipped (v0.5.0)

#### ElfStatCard

- **Purpose:** KPI tile: label, value, hint, trend, optional link, loading.
- **Built on:** composed
- **Key props, variants and parts:** `label`, `value`, `hint`, `trend`, `tone`, `to` via `asChild`, `loading`.
- **Accessibility:** Native semantics; no dedicated APG pattern (Landmark / link). Keyboard and ARIA covered by the Definition of Done.
- **Depends on:** ElfCard, ElfSkeleton
- **Complexity:** S
- **Novatron screens:** courses/stock `AdminStatCard`; forum `StatTile`; HQ dashboards.
- **Status:** shipped (v0.5.0)

#### ElfAspectRatio

- **Purpose:** Fixed-ratio frame for media.
- **Built on:** AspectRatio
- **Key props, variants and parts:** `ratio`.
- **Accessibility:** Native semantics; no dedicated APG pattern. Keyboard and ARIA covered by the Definition of Done.
- **Depends on:** none
- **Complexity:** S
- **Novatron screens:** stock `Thumb`, `PhotoSlot`; course cards.
- **Status:** shipped (v0.5.0)

#### ElfSidebar

- **Purpose:** Collapsible app navigation: groups, items, active state, rail, mobile sheet; `useSidebar()`.
- **Built on:** composed (Collapsible, Sheet, Tooltip)
- **Key props, variants and parts:** `collapsible: offcanvas | icon | none`, `side`, `variant`, `v-model:open`, keyboard shortcut; parts `Provider`, `Header`, `Content`, `Group`, `Menu`, `MenuButton`, `Footer`, `Trigger`, `Rail`.
- **Accessibility:** Native semantics; no dedicated APG pattern (Landmark navigation). Keyboard and ARIA covered by the Definition of Done.
- **Depends on:** ElfSheet, ElfTooltip, ElfCollapsible, ElfSeparator, ElfScrollArea
- **Complexity:** L
- **Novatron screens:** `AppNav` in courses/stock/forum; HQ shell; scout.
- **Status:** shipped (v0.5.0)

#### ElfNavigationMenu

- **Purpose:** Top-level site navigation with flyout panels.
- **Built on:** NavigationMenu
- **Key props, variants and parts:** parts `List`, `Item`, `Trigger`, `Content`, `Link`, `Viewport`, `Indicator`.
- **Accessibility:** WAI-ARIA pattern: [Disclosure navigation](https://www.w3.org/WAI/ARIA/apg/patterns/disclosure/examples/disclosure-navigation/). Keyboard table and roles documented on the component page; Reka provides the interaction model.
- **Depends on:** none
- **Complexity:** M
- **Novatron screens:** Docs top bar; marketing pages (not required by current apps).
- **Status:** shipped (v0.5.0)

#### ElfStepper

- **Purpose:** Multi-step progress and wizard header.
- **Built on:** Stepper
- **Key props, variants and parts:** `v-model`, `orientation`, `linear`; parts `Item`, `Trigger`, `Indicator`, `Title`, `Description`, `Separator`.
- **Accessibility:** Native semantics; no dedicated APG pattern. Keyboard and ARIA covered by the Definition of Done.
- **Depends on:** ElfButton
- **Complexity:** M
- **Novatron screens:** stock `add.vue` (photo, name, details) flow; courses onboarding; HQ provisioning.
- **Status:** shipped (v0.5.0)

#### ElfMenubar

- **Purpose:** Desktop-style horizontal menu bar.
- **Built on:** Menubar
- **Key props, variants and parts:** parts mirror Dropdown Menu.
- **Accessibility:** WAI-ARIA pattern: [Menubar](https://www.w3.org/WAI/ARIA/apg/patterns/menubar/). Keyboard table and roles documented on the component page; Reka provides the interaction model.
- **Depends on:** ElfDropdownMenu styles
- **Complexity:** M
- **Novatron screens:** Rich editors (courses `LessonMarkdownEditor`), docs tooling; low priority.
- **Status:** shipped (v0.5.0)

### v0.7: Advanced inputs and i18n

Search, pickers and uploads: the inputs that are expensive to get right and that Novatron currently hand-rolls.

#### ElfCombobox

- **Purpose:** Searchable single or multi select with custom filtering and async options.
- **Built on:** Combobox
- **Key props, variants and parts:** `v-model`, `multiple`, `searchTerm`, `filterFunction`, `#empty`, `loading`; parts `Anchor`, `Input`, `Trigger`, `List`, `Item`, `Group`, `Empty`.
- **Accessibility:** WAI-ARIA pattern: [Combobox](https://www.w3.org/WAI/ARIA/apg/patterns/combobox/). Keyboard table and roles documented on the component page; Reka provides the interaction model.
- **Depends on:** ElfPopover styles, ElfInput, ElfCheckbox (indicator)
- **Complexity:** L
- **Novatron screens:** courses `AudiencePicker`; stock category/location; scout team picker.
- **Status:** shipped (v0.7.0)

#### ElfAutocomplete

- **Purpose:** Free-text input with suggestions (value is the typed text).
- **Built on:** Autocomplete (Reka 2.11)
- **Key props, variants and parts:** `v-model`, `suggestions`, `#item`, `@select`, `loading`, debounce left to the caller.
- **Accessibility:** WAI-ARIA pattern: [Combobox (list autocomplete)](https://www.w3.org/WAI/ARIA/apg/patterns/combobox/examples/combobox-autocomplete-list/). Keyboard table and roles documented on the component page; Reka provides the interaction model.
- **Depends on:** ElfInput, ElfPopover styles
- **Complexity:** M
- **Novatron screens:** stock `NameAutocomplete` and `DuplicateCard` flow.
- **Status:** shipped (v0.8.0)

#### ElfNumberField

- **Purpose:** Numeric input with steppers, min/max/step, locale formatting.
- **Built on:** NumberField
- **Key props, variants and parts:** `v-model`, `min`, `max`, `step`, `formatOptions`, `locale`.
- **Accessibility:** WAI-ARIA pattern: [Spin button](https://www.w3.org/WAI/ARIA/apg/patterns/spinbutton/). Keyboard table and roles documented on the component page; Reka provides the interaction model.
- **Depends on:** ElfInput styles
- **Complexity:** M
- **Novatron screens:** stock `QuantitySheet`; wishlist quantities.
- **Status:** shipped (v0.7.0)

#### ElfPinInput

- **Purpose:** One-time code or PIN entry.
- **Built on:** PinInput
- **Key props, variants and parts:** `v-model` (array), `length`, `type`, `mask`, `@complete`.
- **Accessibility:** Native semantics; no dedicated APG pattern. Keyboard and ARIA covered by the Definition of Done.
- **Depends on:** ElfInput styles
- **Complexity:** S
- **Novatron screens:** HQ password change or 2FA flows (future).
- **Status:** shipped (v0.7.0)

#### ElfSlider

- **Purpose:** Single or range value selector.
- **Built on:** Slider
- **Key props, variants and parts:** `v-model`, `min`, `max`, `step`, `orientation`, multi-thumb.
- **Accessibility:** WAI-ARIA pattern: [Slider](https://www.w3.org/WAI/ARIA/apg/patterns/slider/). Keyboard table and roles documented on the component page; Reka provides the interaction model.
- **Depends on:** none
- **Complexity:** S
- **Novatron screens:** Audio/video lesson controls, filter ranges (stock price).
- **Status:** shipped (v0.6.0)

#### ElfTagsInput

- **Purpose:** Enter-to-add chips input.
- **Built on:** TagsInput
- **Key props, variants and parts:** `v-model`, `max`, `delimiter`, `addOnPaste`, `duplicate`; parts `Item`, `ItemText`, `ItemDelete`, `Input`.
- **Accessibility:** Native semantics; no dedicated APG pattern (Grid / listbox keyboard). Keyboard and ARIA covered by the Definition of Done.
- **Depends on:** ElfBadge styles, ElfCombobox (optional)
- **Complexity:** M
- **Novatron screens:** courses tags and audiences; stock labels.
- **Status:** shipped (v0.7.0)

#### ElfCalendar

- **Purpose:** Month grid for selecting dates (single, multiple, range via `ElfRangeCalendar`).
- **Built on:** Calendar, RangeCalendar
- **Key props, variants and parts:** `v-model`, `minValue`, `maxValue`, `isDateDisabled`, `locale`, `weekStartsOn`.
- **Accessibility:** WAI-ARIA pattern: [Date picker dialog](https://www.w3.org/WAI/ARIA/apg/patterns/datepicker-dialog/). Keyboard table and roles documented on the component page; Reka provides the interaction model.
- **Depends on:** ElfButton
- **Complexity:** L
- **Novatron screens:** courses assignment due dates; HQ audit log date range.
- **Status:** shipped (v0.7.0)

#### ElfDatePicker

- **Purpose:** Input plus popover calendar; `ElfDateRangePicker`, `ElfTimeField`.
- **Built on:** DatePicker, DateRangePicker, TimeField
- **Key props, variants and parts:** `v-model`, `granularity`, `locale` (Turkish first), `placeholder`.
- **Accessibility:** WAI-ARIA pattern: [Date picker dialog](https://www.w3.org/WAI/ARIA/apg/patterns/datepicker-dialog/). Keyboard table and roles documented on the component page; Reka provides the interaction model.
- **Depends on:** ElfCalendar, ElfPopover, ElfField
- **Complexity:** L
- **Novatron screens:** courses `AssignmentForm`; HQ audit filters.
- **Status:** shipped (v0.7.0)

#### ElfFileUpload

- **Purpose:** Dropzone and button for file selection with previews, validation and progress; bring-your-own upload.
- **Built on:** composed (native `input[type=file]` + drag events)
- **Key props, variants and parts:** `v-model` (`File[]`), `accept`, `maxSize`, `maxFiles`, `capture`, `#item`, `@reject`.
- **Accessibility:** Native semantics; no dedicated APG pattern (Forms). Keyboard and ARIA covered by the Definition of Done.
- **Depends on:** ElfButton, ElfProgress, ElfAlert
- **Complexity:** M
- **Novatron screens:** courses `AssignmentAttachments`; stock `PhotoSlot` and gallery pick; forum post images.
- **Status:** shipped (v0.8.0)

#### ElfCommand

- **Purpose:** Command palette: search, groups, shortcuts; `ElfCommandDialog` wrapper.
- **Built on:** Listbox + Combobox (filter), composed with Dialog
- **Key props, variants and parts:** `v-model:open`, `v-model:searchTerm`, `filterFunction`, parts `Input`, `List`, `Group`, `Item`, `Empty`, `Shortcut`.
- **Accessibility:** WAI-ARIA pattern: [Combobox](https://www.w3.org/WAI/ARIA/apg/patterns/combobox/). Keyboard table and roles documented on the component page; Reka provides the interaction model.
- **Depends on:** ElfDialog, ElfInput, ElfKbd, ElfScrollArea
- **Complexity:** L
- **Novatron screens:** courses `QuickSearch`; docs search; HQ global search.
- **Status:** shipped (v0.7.0)

#### ElfInputGroup

- **Purpose:** Input with leading/trailing addons (icons, buttons, units).
- **Built on:** composed
- **Key props, variants and parts:** parts `Addon`, `Input`, `Button`.
- **Accessibility:** Native semantics; no dedicated APG pattern (Forms). Keyboard and ARIA covered by the Definition of Done.
- **Depends on:** ElfInput, ElfButton
- **Complexity:** S
- **Novatron screens:** Search boxes in `AdminFilterBar`; password reveal.
- **Status:** shipped (v0.7.0)

### v0.8: Rich display

Content-heavy components for lessons, activity feeds and dashboards.

#### ElfCodeBlock

- **Purpose:** Syntax-highlighted code with copy button and filename tab; Shiki, lazy-loaded.
- **Built on:** composed (Shiki, optional peer)
- **Key props, variants and parts:** `code`, `lang`, `filename`, `lineNumbers`, `highlight`, `#actions`.
- **Accessibility:** Native semantics; no dedicated APG pattern (Region + button). Keyboard and ARIA covered by the Definition of Done.
- **Depends on:** ElfButton, ElfTooltip, ElfScrollArea
- **Complexity:** M
- **Novatron screens:** courses `LessonBody` code fences; docs.
- **Status:** shipped (v0.8.0)

#### ElfTimeline

- **Purpose:** Vertical chronological list.
- **Built on:** composed
- **Key props, variants and parts:** parts `Item`, `Marker`, `Content`, `Time`; `orientation`.
- **Accessibility:** Native semantics; no dedicated APG pattern (List). Keyboard and ARIA covered by the Definition of Done.
- **Depends on:** ElfBadge
- **Complexity:** S
- **Novatron screens:** stock `activity.vue`; courses `LessonHistory`, `CourseRevisions`; HQ audit.
- **Status:** shipped (v0.8.0)

#### ElfChart

- **Purpose:** Themed chart wrappers (line, area, bar, donut) on `@unovis/vue` or Chart.js, reading CSS tokens; accessible data table fallback.
- **Built on:** composed (third-party peer dependency)
- **Key props, variants and parts:** `data`, `series`, `type`, `tooltip`, `legend`, `height`; tokens `--chart-1..5`.
- **Accessibility:** Native semantics; no dedicated APG pattern (Chart text alternative). Keyboard and ARIA covered by the Definition of Done.
- **Depends on:** ElfCard, ElfTooltip
- **Complexity:** L
- **Novatron screens:** forum `ActivityChart`; courses/stock dashboards; HQ presence.
- **Status:** shipped (v0.8.0)

#### ElfTree

- **Purpose:** Hierarchical expandable list with selection.
- **Built on:** Tree
- **Key props, variants and parts:** `items`, `v-model`, `multiple`, `getKey`, `getChildren`, `#item`.
- **Accessibility:** WAI-ARIA pattern: [Tree view](https://www.w3.org/WAI/ARIA/apg/patterns/treeview/). Keyboard table and roles documented on the component page; Reka provides the interaction model.
- **Depends on:** ElfCollapsible styles
- **Complexity:** M
- **Novatron screens:** courses `SectionManager`, `LessonOutline`; stock `CategoryManager`, locations.
- **Status:** shipped (v0.8.0)

#### ElfSplitter

- **Purpose:** Resizable panels, keyboard operable.
- **Built on:** Splitter
- **Key props, variants and parts:** `direction`, `autoSaveId`, `minSize`, `collapsible`.
- **Accessibility:** WAI-ARIA pattern: [Window splitter](https://www.w3.org/WAI/ARIA/apg/patterns/windowsplitter/). Keyboard table and roles documented on the component page; Reka provides the interaction model.
- **Depends on:** none
- **Complexity:** M
- **Novatron screens:** courses `LessonMarkdownEditor` split preview; `DiffView`.
- **Status:** shipped (v0.8.0)

#### ElfRating

- **Purpose:** Star or numeric rating input.
- **Built on:** Rating
- **Key props, variants and parts:** `v-model`, `max`, `readonly`.
- **Accessibility:** WAI-ARIA pattern: [Radio group](https://www.w3.org/WAI/ARIA/apg/patterns/radio/). Keyboard table and roles documented on the component page; Reka provides the interaction model.
- **Depends on:** none
- **Complexity:** S
- **Novatron screens:** Course feedback (future).
- **Status:** shipped (v0.8.0)

#### ElfCarousel

- **Purpose:** Swipeable slides (optional peer: Embla).
- **Built on:** composed (`embla-carousel-vue`)
- **Key props, variants and parts:** `opts`, `orientation`, `plugins`, parts `Content`, `Item`, `Previous`, `Next`.
- **Accessibility:** WAI-ARIA pattern: [Carousel](https://www.w3.org/WAI/ARIA/apg/patterns/carousel/). Keyboard table and roles documented on the component page; Reka provides the interaction model.
- **Depends on:** ElfButton
- **Complexity:** M
- **Novatron screens:** stock photo galleries; low priority.
- **Status:** shipped (v0.8.0)

#### ElfMarkdown

- **Purpose:** Safe Markdown renderer with ElfUI prose styles (headings, tables, blockquote, code).
- **Built on:** composed (unified/remark, sanitised)
- **Key props, variants and parts:** `source`, `components`, `sanitize`.
- **Accessibility:** Native semantics; no dedicated APG pattern. Keyboard and ARIA covered by the Definition of Done.
- **Depends on:** ElfCodeBlock
- **Complexity:** L
- **Novatron screens:** forum `MarkdownContent`; courses `LessonBody`; docs.
- **Status:** shipped (v0.8.0)

### v0.9: Layout and utilities

Decide what to ship for layout, finish provider and theme utilities, and harden the registry for third-party themes.

#### ElfConfigProvider

- **Purpose:** Global defaults: locale and direction, tooltip delay, portal target, id seed (wraps Reka `ConfigProvider`).
- **Built on:** ConfigProvider
- **Key props, variants and parts:** `locale`, `dir`, `scrollBody`, `to` (portal), `useId`.
- **Accessibility:** Native semantics; no dedicated APG pattern. Keyboard and ARIA covered by the Definition of Done.
- **Depends on:** none
- **Complexity:** S
- **Novatron screens:** Every app root (`app.vue`); required for Turkish date/number formatting.
- **Status:** shipped (v0.7.0)

#### ElfPortal config

- **Purpose:** Document the teleport target contract (`#elf-portal`) and SSR behaviour.
- **Built on:** Teleport
- **Key props, variants and parts:** through `ElfConfigProvider`.
- **Accessibility:** Native semantics; no dedicated APG pattern. Keyboard and ARIA covered by the Definition of Done.
- **Depends on:** ElfConfigProvider
- **Complexity:** S
- **Novatron screens:** Overlays inside scroll containers; docs previews.
- **Status:** shipped (v0.9.0)

#### Layout helpers (decision)

- **Purpose:** `ElfContainer`, `ElfStack`, `ElfGrid`.
- **Built on:** —
- **Key props, variants and parts:** **Decision: do not ship components.** Tailwind utilities already express them; ship documented recipes (page shell, sidebar layout, responsive grid) on the docs site instead.
- **Accessibility:** Native semantics; no dedicated APG pattern. Keyboard and ARIA covered by the Definition of Done.
- **Depends on:** —
- **Complexity:** S
- **Novatron screens:** Recipes derive from `AdminSection` and `AdminPageHeader`.
- **Status:** shipped (v0.9.0, as documented recipes)

#### Theme utilities

- **Purpose:** `createElfTheme()` (token map to CSS) and a CLI-less 'create your theme' checker (contrast, missing tokens); semantic token additions `--success`, `--warning`, `--info`, `--chart-*`, `--sidebar-*`.
- **Built on:** utility
- **Key props, variants and parts:** `tokens`, `validate`.
- **Accessibility:** Native semantics; no dedicated APG pattern (Contrast (WCAG 2.2 AA)). Keyboard and ARIA covered by the Definition of Done.
- **Depends on:** none
- **Complexity:** M
- **Novatron screens:** `nova` theme maintenance; contrast gate in CI.
- **Status:** shipped (v0.9.0)

### v0.10: App-level composites

Novatron-specific patterns that are reused across more than one app. Each is built only from core components. Recommendation per item is below.

#### ElfAdminPage (pattern)

- **Purpose:** Page header, filter bar, table, pagination, empty/error/skeleton states wired together.
- **Built on:** composed
- **Key props, variants and parts:** recipe over `ElfDataTable`, `ElfBreadcrumb`, `ElfEmpty`, `ElfAlert`.
- **Accessibility:** Native semantics; no dedicated APG pattern. Keyboard and ARIA covered by the Definition of Done.
- **Depends on:** ElfDataTable, ElfEmpty, ElfAlert, ElfBreadcrumb
- **Complexity:** M
- **Novatron screens:** courses `admin/ui/*`; stock `admin/ui/*`.
- **Status:** planned

#### ElfLightbox

- **Purpose:** Full-screen image viewer: close on Escape, focus return, zoom, swipe.
- **Built on:** Dialog
- **Key props, variants and parts:** `src`, `alt`, `gallery`, `v-model:open`.
- **Accessibility:** WAI-ARIA pattern: [Dialog (modal)](https://www.w3.org/WAI/ARIA/apg/patterns/dialog-modal/). Keyboard table and roles documented on the component page; Reka provides the interaction model.
- **Depends on:** ElfDialog, ElfButton
- **Complexity:** M
- **Novatron screens:** stock `Lightbox`, `Thumb`; courses media.
- **Status:** planned

#### ElfCameraCapture

- **Purpose:** Camera stream capture with gallery fallback, permission states.
- **Built on:** composed (`getUserMedia`)
- **Key props, variants and parts:** `@captured(blob)`, `facingMode`, `#fallback`.
- **Accessibility:** WAI-ARIA pattern: [Dialog (modal)](https://www.w3.org/WAI/ARIA/apg/patterns/dialog-modal/). Keyboard table and roles documented on the component page; Reka provides the interaction model.
- **Depends on:** ElfDialog, ElfButton, ElfAlert
- **Complexity:** L
- **Novatron screens:** stock `CameraCapture`, `PhotoSlot`.
- **Status:** planned

#### ElfQuizRunner

- **Purpose:** Question stepper with answer review and scoring slots.
- **Built on:** composed
- **Key props, variants and parts:** `questions`, `v-model`, `@complete`; slots per question type.
- **Accessibility:** WAI-ARIA pattern: [Radio group](https://www.w3.org/WAI/ARIA/apg/patterns/radio/). Keyboard table and roles documented on the component page; Reka provides the interaction model.
- **Depends on:** ElfStepper, ElfRadioGroup, ElfCheckbox, ElfProgress, ElfButton
- **Complexity:** L
- **Novatron screens:** courses `QuizRunner`, `LessonShell`.
- **Status:** planned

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
4. **Niche but real.** A new component must name the work it serves (a scout in the stands, an editor reviewing a change, an
   engineer reading a sensor), with at least one Novatron screen or a concrete outside use. "Looks cool in a demo" is not a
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
| v1.5 | Field tools | Tally, Hold Button, Bracket, Rank List, Event Timeline, Unit Input, Logbook | Glove-friendly touch targets recipe; scout and stock screens |
| v1.6 | Shape language and tooling | none new | Theme signature tokens (corner cut, rules, focus style); `elfui audit` slop linter; exported theme metadata; second neutral surface token (`sidebar`/panel) |

### v1.1: Honest by default

**Status:** shipped (v1.1.0). Everything below is in the release.

Foundation work first, so that the new components and our own site follow the rules they ship with.

- **Docs site and Examples against the guide.** The landing page drops the background grid, the colour orbs, the eyebrow pill
  that repeats the headline, the stats strip and the bento grid; sections vary on purpose; the footer carries only real link
  groups; glass stays as the site's material for the floating layer. The 3D elf eye stays unchanged: it is the logo and
  the site's identity motif. Example screens label their sample data, name the period of every trend and are rebuilt around the one
  decision each screen supports.
- **`elfui design`** (CLI): asks for the product, audience, theme and the three dials (or takes flags) and writes a
  `DESIGN.md` that agents and antislop read before building.
- **Stat Card `placeholder`**: marks the value as sample data, visibly and for screen readers.
- **Gradient Text `animate="once"`**: one pass instead of the loop; `animate` (`true`) keeps looping for compatibility and the
  docs discourage it in apps.

#### ElfDatum

- **Purpose:** Show a value together with where it comes from: source, time of measurement and method, in an accessible
  disclosure ("12.4 V · battery sensor · 14:05"). The answer to invented numbers.
- **Built on:** Popover (disclosure), `Intl.DateTimeFormat` / relative time from the config locale.
- **Key props:** `value`, `unit`, `source`, `asOf` (Date), `method`, `stale-after` (marks old values), slot for custom detail.
- **Accessibility:** Value is plain text; the provenance trigger is a button named "Source for <label>"; stale state uses text,
  not only colour.
- **Complexity:** S. **Novatron:** stock quantities, HQ dashboard figures, scout averages.

#### ElfMeter

- **Purpose:** A scalar within a known range with low, high and optimum zones (battery voltage, storage quota, pressure).
  Progress is for task completion; Meter is for a measurement.
- **Built on:** native `<meter>` semantics (`role="meter"` with `aria-valuenow/min/max/valuetext`), drawn with tokens.
- **Key props:** `value`, `min`, `max`, `low`, `high`, `optimum`, `label`, `valueText`, `orientation`, `size`.
- **Accessibility:** APG Meter pattern; zone is announced in `valueText`, not only coloured.
- **Complexity:** S. **Novatron:** robot battery and pit checks, stock levels.

#### ElfBulletChart

- **Purpose:** One measure against a target and qualitative ranges in a single line (Stephen Few's bullet graph). Replaces the
  gauge and the decorative donut with something you can read at a glance and compare in a column.
- **Built on:** plain SVG, no chart dependency.
- **Key props:** `value`, `target`, `ranges` (array of thresholds), `max`, `label`, `format`, `orientation`.
- **Accessibility:** `role="img"` with a generated sentence ("82 of target 90, in the good range"); optional data table.
- **Complexity:** M. **Novatron:** scouting KPIs per team, course completion against goal.

#### ElfSparkline

- **Purpose:** A word-sized trend line beside a number, with the last, min and max points marked. A trend only exists when
  there is a series, so this is the honest companion to Stat Card's `trend`.
- **Built on:** plain SVG.
- **Key props:** `data` (number[]), `labels`, `show` (`last`, `min`, `max`), `variant` (line, bar, win-loss), `height`.
- **Accessibility:** `role="img"` with a summary ("rising from 12 to 30 over 7 days"); visually hidden table on demand.
- **Complexity:** S. **Novatron:** match scores per team, stock movement.

#### ElfStatusGlyph

- **Purpose:** A state shown by shape, colour and text together (circle ok, triangle warning, square stopped, diamond
  unknown, ring pending), readable by colour-blind users and in forced colours. Replaces the decorative status dot.
- **Built on:** inline SVG and text.
- **Key props:** `status` (`ok`, `warning`, `error`, `info`, `pending`, `unknown`), `label`, `live` (one pulse on change only),
  `size`.
- **Accessibility:** Text label always present (visible or visually hidden); `live` announces changes politely once.
- **Complexity:** S. **Novatron:** HQ app health, presence, scout sync state.

### v1.2: Editorial and quiet controls

**Status:** shipped (v1.2.0).

For long-form reading and reviewing: courses lessons, documentation, change review. Typography carries these components, so
they read well in every theme without decoration.

Feedback from the first apps built on 1.x added two themes to this release:

- **Quiet controls.** The default Input and Button are deliberately sturdy, which reads as heavy in dense or editorial
  screens. 1.2 adds quieter, additive options and keeps the defaults unchanged: Input, Textarea, Select and Input Group get
  `variant="underline"` (bottom border only, label above) and `variant="soft"` (borderless muted fill) plus a `size`; Button
  gets `variant="subtle"`, `variant="underline"` and a `morph` prop (rounded at rest, square corners on hover and focus).
- **Clickable things look clickable.** In a real app a table title that opened a page looked like plain text. 1.2 adds
  **ElfLink** (always underlined in running text, external links marked and announced), a documented row-link pattern for
  Table and Data Table, and a "Make clickable things look clickable" section in the anti-slop guide, the agent skill and
  `llms.txt`, so agents building with ElfUI do it by default.

#### ElfSidenote

- **Purpose:** Margin notes beside the paragraph they belong to (Tufte-style). Below the `lg` breakpoint they become inline
  toggles under the reference.
- **Built on:** CSS anchor positioning with a grid fallback; Collapsible for the narrow layout.
- **Key props:** `id`, `numbered`, `side`; `ElfSidenoteRef` for the in-text marker.
- **Accessibility:** Reference is a link or button tied with `aria-describedby`; reading order stays logical without CSS.
- **Complexity:** M. **Novatron:** courses lessons.

#### ElfFootnote and ElfReferences

- **Purpose:** Auto-numbered citations with back-links, so claims carry their evidence.
- **Built on:** a provide/inject registry that numbers notes in document order.
- **Key props:** `ElfFootnote` (`id`, content slot), `ElfReferences` (`title`, `as`), back-link label from the locale.
- **Accessibility:** DPub-ARIA roles (`doc-noteref`, `doc-endnotes`, `doc-backlink`) and focus return to the reference.
- **Complexity:** S. **Novatron:** courses, forum long posts.

#### ElfDiff

- **Purpose:** Show what changed between two texts or values, inline or side by side, with word-level highlights. Render-only:
  this revisits the earlier "diff view is app-level" decision for display, not editing.
- **Built on:** a small word/line diff (Myers) in the package; no editor dependency.
- **Key props:** `before`, `after`, `mode` (`inline`, `split`), `granularity` (`word`, `line`), `labels`.
- **Accessibility:** Insertions and deletions use `<ins>`/`<del>` with visually hidden "added"/"removed" text and +/- glyphs,
  never colour alone.
- **Complexity:** M. **Novatron:** HQ audit log (role and permission changes), courses revisions.

#### ElfAnnotatedImage

- **Purpose:** An image or diagram with numbered hotspots tied to a list of notes. On small screens the markers stay and the
  notes become a list under the image.
- **Built on:** AspectRatio, Popover; positions in percentages so the image can scale.
- **Key props:** `src`, `alt`, `annotations` (`{ x, y, title, body }[]`), `v-model:active`.
- **Accessibility:** Markers are buttons in reading order with arrow-key movement; the note list is the accessible source.
- **Complexity:** M. **Novatron:** robot part diagrams in courses, scout field positions.

#### ElfPrintPage

- **Purpose:** A page frame (A4 or Letter) that looks the same on screen and on paper: margins, page breaks, a running header
  and footer. For invoices, certificates and reports.
- **Built on:** `@page` CSS and print media queries.
- **Key props:** `size`, `orientation`, `margin`, header and footer slots, `pageNumbers`.
- **Accessibility:** Plain document structure; print output keeps real text, not images.
- **Complexity:** M. **Novatron:** course certificates, stock reports.

### v1.3: Motion, type and resilience

**Status:** shipped (v1.3.0).

An anti-slop polish release, driven by research into why generated interfaces look alike (Anthropic's frontend design
skill write-up, Emil Kowalski's design-engineering skills, and practitioner guides on "vibe-coded" tells). No new
components; the existing ones get the details that separate a designed interface from a default one.

- **Motion system.** Easing and duration tokens (`--elf-ease-*`, `--elf-duration-*`); every component animation audited:
  ease-out for enter and exit, ease-in-out for movement, exits faster than enters, popups scale from 0.95 at their trigger,
  transform and opacity only, a reduced-motion path for each. A subtle press scale on Button and Toggle.
- **Typography.** Font tokens per theme (`--elf-font-sans`, `--elf-font-display`, `--elf-font-mono`) with a recommended pairing
  that fits each theme's character, a Typography page, tabular figures wherever numbers line up or change, and a deliberate
  pairing for the docs site itself.
- **Resilience.** A stress-test suite that mounts components with worst-case content (long, short, huge, empty) at phone and
  desktop widths, the fixes it found, and a "Break it before you ship it" section in the anti-slop guide.
- **Taste capture.** `elfui design --add-correction` records a reviewer's correction with its reason in `DESIGN.md`, so agents
  follow it next time.

### v1.4: Theme generator and Studio

**Status:** shipped (v1.4.0).

A theme that is random but not generic. Rule sets stand in for a designer's taste, and every result is checked.

- **`generateElfTheme`.** A seeded generator with eight design directions (Editorial, Field, Technical, Humanist, Swiss,
  Archive, Nocturne, Brutalist). Each direction fixes font pairs, radius, hue families, chroma, neutrals and glass. Primary
  hues avoid the violet band, the default AI fonts are never picked, and every result passes WCAG 2.2 AA (`checkElfTheme`).
- **Palette import.** `parseElfPalette` and `fetchElfPalette` read Coolors, Color Hunt and Lospec links or a list of colours;
  `elfClassicPalettes` ships the Sanzo Wada combinations. The generator builds a full theme around a palette.
- **Theme Studio.** A standalone page (`/studio`): shuffle with keyboard shortcuts and history, keep colours, fonts or shape,
  preview three realistic scenes, edit colours, fonts and shape in place with the contrast check live, and export the CSS.

### v1.5: Field tools

For work done standing up, on a phone, in bright light or with gloves: competitions, workshops, warehouses. Large targets,
no hover dependence, undo instead of confirm where it is safe.

#### ElfTally

- **Purpose:** A counter with big tap targets, long-press repeat, optional haptic feedback and an undo history. Counting game
  pieces, parts or attendance.
- **Built on:** NumberField semantics (`role="spinbutton"`), Pointer Events, `navigator.vibrate` where available.
- **Key props:** `v-model`, `min`, `max`, `step`, `label`, `haptics`, `history` (undo depth), `size` (up to 64px targets).
- **Accessibility:** Arrow keys, Page Up/Down, Home/End; changes announced politely; undo is a real button.
- **Complexity:** M. **Novatron:** scout match counters, stock counting.

#### ElfHoldButton

- **Purpose:** Press and hold to confirm a frequent risky action without a dialog each time. A ring fills while held and
  resets on release.
- **Built on:** Button, Pointer Events, keyboard hold on Space/Enter.
- **Key props:** `duration`, `label`, `holdingLabel`, `variant`, emits `confirm`.
- **Accessibility:** Holding is not required for everyone: a second activation within a short time or an `aria-describedby`
  hint plus a fallback confirm keeps it operable for users who cannot hold (WCAG 2.5.1 / 2.5.7).
- **Complexity:** M. **Novatron:** stock "remove item", scout "reset match".

#### ElfBracket

- **Purpose:** Single and double elimination brackets with seeds, scores, winners and the path of a selected team.
- **Built on:** semantic nested lists and SVG connectors; ScrollArea on small screens.
- **Key props:** `rounds` (matches with participants and scores), `type` (`single`, `double`), `v-model:highlight`, match slot.
- **Accessibility:** Each round is a labelled list; matches announce participants, scores and winner; arrow keys move between
  matches.
- **Complexity:** L. **Novatron:** playoff brackets in scout; also esports and school tournaments.

#### ElfRankList

- **Purpose:** An ordered list the user ranks: drag on touch and mouse, Alt+Arrow on the keyboard, with move-to-top and
  move-to-position actions. Alliance pick lists, priorities, playlists.
- **Built on:** Listbox semantics with an explicit reorder mode; no drag-and-drop dependency.
- **Key props:** `v-model` (items), `itemKey`, `label`, item slot, `disabled`.
- **Accessibility:** Reorder announced through a live region ("Team 254 moved to position 3 of 24"); every drag action has a
  keyboard and a button path.
- **Complexity:** M. **Novatron:** scout alliance selection.

#### ElfEventTimeline

- **Purpose:** A horizontal time track with event markers and a scrubber, synchronised with a `<video>` or audio element when
  one is given. Match review, recordings, logs.
- **Built on:** Slider (scrubber) plus a marker layer.
- **Key props:** `duration`, `v-model:time`, `events` (`{ time, label, kind }[]`), `media` (element ref), `zoom`.
- **Accessibility:** The scrubber is a slider with a time `valueText`; markers are buttons in time order; keys jump to the
  next or previous event.
- **Complexity:** L. **Novatron:** scout match video review.

#### ElfUnitInput

- **Purpose:** A number with a unit, converting between units on demand (mm and in, kg and lb, °C and °F), formatted for the
  locale.
- **Built on:** NumberField plus Select for the unit.
- **Key props:** `v-model` (value in a base unit), `units` (definitions with factors), `v-model:unit`, `precision`.
- **Accessibility:** The unit is part of the accessible name and `valueText`; conversion does not move focus.
- **Complexity:** M. **Novatron:** stock parts, robot build specs.

#### ElfLogbook

- **Purpose:** A stream of timestamped entries with author, tags and a composer at the end. Pit logs, lab notebooks,
  incident notes.
- **Built on:** a feed (`role="feed"`) with articles, Timeline styling, Textarea composer.
- **Key props:** `entries`, `groupBy` (`day`, `match`), `v-model:draft`, emits `submit`, entry slot.
- **Accessibility:** APG Feed pattern (Page Up/Down between entries); times use `<time datetime>`.
- **Complexity:** M. **Novatron:** pit notes in scout, stock change notes.

### v1.6: Shape language and tooling

- **Theme signature tokens.** `--elf-corner` (`round`, `cut`, `square`) adds a cut corner taken from the notch in the logo as
  an opt-in shape for Card, Button and Badge; `--elf-rule` sets the hairline style of separators; `--elf-focus-style` lets
  a theme choose an offset ring or an inset bar. Each theme declares its motif so themes differ in shape, not only in hue.
- **`elfui audit`.** A CLI that scans `.vue` files for slop tells and prints a PASS/FAIL report: glass on glass and glow counts per
  file, looping Gradient Text, hard-coded colours and `dark:` variants, emoji in templates, stock AI icons, fake-person
  placeholders, stat cards with a `trend` but no `hint`. Runs in CI with `--strict`.
- **Theme metadata.** `themeMeta` exports each theme's character, intended use and default dials for tools and agents.
- **Second neutral surface.** A `sidebar`/panel surface token per theme (slightly cooler or warmer than the content background) so app shells get a tinted rail or toolbar without hard-coded colours. A new token, so it ships with the other signature tokens.

### Deliberately not building

These are slop magnets with no real job, so ElfUI will not ship them as components: animated gradient borders, particle or
aurora backgrounds, a fake terminal window, a "trusted by" logo marquee, a testimonial carousel, a three-tier pricing table
with a "Most popular" badge, typewriter headline effects.

## Novatron composites and where they belong

The audit of `courses/app/components`, `stock/app/components` and `forum/app/components` found that `admin/ui/*` is the same eleven components in courses and stock, and that all three apps hand-roll a toast host and confirm dialog. Every one of those is covered by a core component above. Items that are specific to one app are listed with a recommendation so we do not grow the core library with domain code.

| Novatron component | Recommendation | Reasoning |
| :--- | :--- | :--- |
| Admin table, filter bar, pagination, stat card, chips, empty, skeleton, error box (`admin/ui/*` in courses and stock) | **Core** | Duplicated byte-for-byte in two apps already. They map to `ElfDataTable`, `ElfPagination`, `ElfToggleGroup`, `ElfStatCard`, `ElfEmpty`, `ElfSkeleton`, `ElfAlert`. The `ElfAdminPage` recipe is documentation, not a component. |
| Confirm dialog, sheet, toast host | **Core** | `ElfAlertDialog`, `ElfSheet`, `ElfToaster`. Three apps each hand-roll them. |
| Name autocomplete | **Core (generic part)** | `ElfAutocomplete` is generic. The stock-specific catalog lookup stays in the app. |
| Lightbox | **Core, optional registry item** | Small, generic, and needs the same focus handling as Dialog. Offered through the registry so apps that do not need it do not pay for it. |
| Camera capture | **Registry-only ("pro") item** | Depends on browser APIs and device quirks, is used in one app, and has a large surface to maintain. Ship it as a copy-in registry item, not part of the package entry. |
| Quiz runner shell | **App-level until a second consumer exists** | Only courses uses it and its model (question types, scoring) is domain specific. Extract the generic stepper and answer controls into core; keep the runner in courses. |
| Markdown editor and diff view | **App-level (editing); render-only `ElfDiff` planned for v1.2** | Editing is heavy, domain specific, and better served by a dedicated library. Core provides `ElfMarkdown` and, from v1.2, `ElfDiff` for display only. |
| QR code | **App-level** | Single consumer and a thin wrapper over a library. |
| App navigation (`AppNav`, `BottomTabs`, `MobileTopBar`) | **Core (`ElfSidebar`) plus recipe** | Sidebar is core. The mobile bottom tab bar is a documented recipe over `ElfTabs`/`ElfToggleGroup` styling; revisit if a second pattern appears. |

The v0.10 composites (`ElfAdminPage`, `ElfLightbox`, `ElfCameraCapture`, `ElfQuizRunner`) are specified above so that the core API is designed with them in mind, but they are built last, only after the first consumer app has migrated, and only the generic ones (`ElfLightbox`, the Admin page recipe) go into the core entry point.

## Explicitly out of scope

- **Automatic light/dark switching.** `woodelf` is a light theme chosen with `data-theme`; there is no `prefers-color-scheme` switch.
- **Layout components** (`Container`, `Stack`, `Grid`): documented as Tailwind recipes (v0.9).
- **Rich text and Markdown editors**: render-only `ElfMarkdown`; editing stays in apps.
- **Icon set**: ElfUI is icon-agnostic. Components take icons by slot; docs examples use `lucide-vue-next` or `@nuxt/icon`.
- **Form validation library**: `ElfField` shows errors and wires ARIA; examples document integration with VeeValidate and Zod but ElfUI does not depend on them. Reka's `Form`/`Field` primitives may be reconsidered at v1.0.
- **Data fetching, state management, i18n runtime.**
- **Color picker** (Reka ships `ColorArea`, `ColorField` and friends): no Novatron use; reconsider on demand.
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
- Order within a milestone may change when a Novatron app is blocked, but dependencies always come first (for example `ElfLabel` before `ElfField`).
- The first Novatron migration target is the `stock` app after v0.5 (sheets, toasts, table, autocomplete, camera as an app-level piece), then `courses` after v0.7.
- **v1.0 status (1.0.0):** shipped as a library-only release: v0.3 to v0.9 shipped, the API freeze review done and applied, the Accessibility, Versioning, Upgrading to 1.0 and Migrating from hand-rolled components pages written. Still open and tracked for 1.x: the manual screen-reader pass (the checklist is on the Accessibility page) and moving `stock` and `courses` to ElfUI 1.x in production.
- **v1.0 criteria:** all of v0.3 to v0.9 shipped; the API freeze review done; a manual screen-reader pass (NVDA with Firefox, VoiceOver with Safari) on Dialog, Select, Combobox, Dropdown Menu, Data Table and Date Picker; `stock` and `courses` running on ElfUI in production; a migration guide from the Novatron hand-rolled components; docs complete, including Testing and Contributing.

## Sources surveyed

- shadcn-vue component catalogue (accordion to tooltip, plus blocks and charts, sidebar, sonner, data table): <https://www.shadcn-vue.com/docs/components>
- Reka UI primitives list (and the 2.11 package installed in this repo): <https://reka-ui.com/docs/components/accordion>
- Nuxt UI v4 components (UApp, UDashboard*, UTable, UCommandPalette, UStepper, UTimeline, UFileUpload, UChip and others): <https://ui.nuxt.com/docs/components>
- Radix Themes components: <https://www.radix-ui.com/themes/docs/components/overview>
- WAI-ARIA Authoring Practices Guide patterns: <https://www.w3.org/WAI/ARIA/apg/patterns/>
- Impeccable (Apache 2.0), the source of the page-mode idea (Operate, Read, Persuade) in the anti-slop guide: <https://github.com/pbakaus/impeccable>
- Novatron apps: `courses/app/components` (admin/ui, layout, lesson, chat), `stock/app/components` (ui, add, item, admin), `forum/app/components` (post, comment, stats, layout).

Note: the shadcn-vue, Nuxt UI and Radix lists were compared from memory of their documented catalogues at the time of writing and the Reka list was verified against the installed package; re-verify the external catalogues when starting each milestone.
