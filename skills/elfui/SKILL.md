---
name: elfui
description: Build Vue 3 and Nuxt 4 interfaces with the ElfUI component library (@xouyi/elfui) without generic AI-looking output. Use when a task creates, edits or reviews UI in a project that depends on @xouyi/elfui, uses Elf-prefixed components, data-theme ElfUI themes or --elf-* tokens.
---

# ElfUI

ElfUI (`@xouyi/elfui`) is an accessible component library for Vue 3 and Nuxt 4 on Reka UI and Tailwind CSS v4, with ten
themes driven by `--elf-*` tokens. Full reference (every component, prop, slot, token and rule):
https://xouyi.github.io/elfUI/llms-full.txt . Read it before using a component you have not used in this project.

This skill has two parts: how to use the library correctly, and how to use it without producing AI slop. Slop is a
technique used because it is a default, not because it does something. The anti-slop part is adapted from antislop
(https://github.com/miqdadbadjuber/anti-slop, MIT); if that skill is installed, apply both. The page-mode idea comes
from Impeccable (https://github.com/pbakaus/impeccable, Apache 2.0).

## What job does the page do?

Pick a mode per page, not per product:

- Operate (apps, dashboards, settings): one font family is often enough, fixed rem scale with steps of about 1.125 to
  1.2, motion 150 to 250 ms for state change only, accent only for the primary action, selection and state.
- Read (docs, articles, changelogs): the frame carries the identity; the reading column stays calm, a reading face,
  real contrast, 60 to 75 characters. Monospace is for code and data only.
- Persuade (landing, pricing): display type, colour and one authored motion moment get full commitment.
- A theme lends four things on Operate and Read pages: type, palette, density and one signature move (typically one
  glass surface). Layout, navigation and controls stay standard. Imitating a terminal, instrument panel or newspaper
  is a costume.

## Before you build

1. Look for `DESIGN.md` (or `design.md`) in the app. If it exists, read its `## Corrections` section first (every line
   is a rule a reviewer already gave) and follow it, then its theme, dials, accent moment and motif. When the user
   corrects a design decision, offer to record it:
   `bunx @xouyi/elfui design --add-correction "<rule>" --reason "<why>"`.
2. If it does not exist and the task is shippable UI, ask the user ONE question to set the direction, for example
   "Should this feel calm and dense like an admin tool, or bold like a product page?". If you cannot ask, use the
   calm defaults below and say in your reply that the result has no design direction yet.
3. State the direction in one line before writing code:
   `Reading this as: <screen> for <audience>, theme <name>, dials ENERGY x / RHYTHM y / MOTION z.`

Dials (1 calm, 2 balanced, 3 bold): ENERGY is how loud the screen is, RHYTHM is how much sections differ, MOTION is how
much moves. Calm default: 1 / 1 / 1. MOTION 1 means state changes only, which is what ElfUI components already do.

## Using the library

- Use ElfUI components instead of hand-rolled buttons, inputs, selects, dialogs, tabs, tables, toasts. In Nuxt they are
  auto-imported with the `Elf` prefix (`<ElfButton>`); in Vue import them from `@xouyi/elfui`.
- Set appearance with props (`variant`, `size`), not with classes that restyle the component.
- Style your own markup with semantic token utilities (`bg-background`, `text-muted-foreground`, `border-border`,
  `bg-primary`). Never hard-code colours (`#hex`, `bg-violet-500`) and never write `dark:` variants: the theme decides
  light or dark.
- Coloured text uses the `-text` tokens (`text-destructive-text`, `text-success-text`, `text-warning-text`,
  `text-info-text`). The plain tokens are fills.
- Never override radius with arbitrary values. Radius comes from the theme (`nova` is 0px).
- Theme switching: configure once (Nuxt module `themes` and `persist`, or `createElfTheme` in Vue) and call
  `useElfTheme()`. Never write `data-theme` or cookies by hand.
- Label every input; give icon-only buttons an accessible name; Dialogs need a title and a description; a Tabs list
  needs a label.
- Keep exactly one `default` (primary) Button per view. `destructive` is for irreversible actions only.
- Project setup: `bunx @xouyi/elfui@latest init --theme <name> --yes`, then `bunx @xouyi/elfui add <component>`.

## Choosing a theme

Pick the theme from the product and its users and write the reason down. `elf` (violet on black) is the ElfUI brand and
also the most common AI default: for a user's own product prefer another theme or a custom primary.

| Theme | Use for |
| :-- | :-- |
| `nova` | Engineering, competition and data-dense tools; sharp 0px corners |
| `darkelf` | Developer tools where content carries the colour |
| `moonelf` | Night-time, monitoring, long reading sessions |
| `vampirelf` | Media, games, editorial with a strong voice |
| `highelf` | Playful products, communities, events |
| `forestelf` | Terminals, finance and operations tools |
| `woodelf` | Content-first, education, civic (light) |
| `seaelf` | Calm business software, healthcare, forms (light) |
| `sunelf` | Warm consumer products (light) |
| `snowelf` | Friendly consumer and onboarding (light, round) |
| `bloomelf` | Lifestyle, wellness and shops (light, rose) |
| `scrollelf` | Documentation and long reading (light, paper, serif) |

Dark needs a reason (used in the dark, next to video, long technical sessions). Without one, ship a light and a dark
theme with `ElfThemeSwitcher`.

## Dose limits

Expressive features in ElfUI are opt-in props. Use them only with a one-line reason, within these limits per screen:

- `glass` is ElfUI's signature material (like iOS translucency), not slop. Use it for the floating layer: headers,
  toolbars, tab bars, media controls, menus, dialogs and cards over imagery, video or maps. It needs real content
  behind it, never glass on glass, and long reading surfaces (articles, tables, forms) stay solid.
- Button `glow`: at most 1, on the action the screen exists for.
- `ElfGradientText`: at most 1 phrase (a product or brand name). Do not use `animate` in apps: it loops.
- Primary colour: the key action and links. Not icons, borders, backgrounds and badges all at once.
- Shadows: keep the components' own. Do not add large shadows to cards.
- Backgrounds: no grid, dot pattern, blueprint lines or blurred colour orbs behind content unless the brand defines them.

## Content and data

- Never invent numbers, deltas, testimonials, customer logos, activity feed entries or people. Use real data from the
  app, or a visible placeholder (`—`, "Sample data").
- `ElfStatCard`: show `trend` only with a real comparison period named in `hint` and `trendLabel`. Do not default to a
  row of four equal cards; show the numbers the user acts on, the most important one first.
- Charts (`ElfBarChart`, `ElfAreaChart`, ...): the title is the question the chart answers ("Failed jobs per hour, last 24 h").
- `ElfEmpty`: say why it is empty and offer the one action that fills it.
- `ElfDataTable`: columns come from the decision the user makes; the deciding column comes first; row menus hold only
  actions that work.
- Form placeholders describe the format (`email@example.com`), never fake people (`John Doe`).

## Layout

- Build each screen around the one decision the user makes on it. Do not default to sidebar + four stat cards + chart +
  table. Cut sections that only exist because templates have them.
- No pill badge above the `h1` that repeats the headline. Badges mark real states.
- No bento grid unless the items really differ in size. No four-column template footer when there are six links.
- `ElfSidebar`: group links with `ElfSidebarGroupLabel`, mark the current page with `isActive`, keep `tooltip` on items
  for the icon rail, include `ElfSidebarTrigger` for mobile.
- Vary section composition only as much as the RHYTHM dial allows.
- At most about four choices at a decision point (one primary, one or two secondary, the rest in a menu); group
  navigation beyond about five top-level items.

## Clickable things look clickable

- Links are underlined: use `ElfLink` (`inline`, `muted`, `standalone`), never accent-coloured text without an underline.
  Router links: `<ElfLink :as="NuxtLink" to="/x">`. New-tab links: `external`.
- Actions are `ElfButton`s. Never put a click handler on plain text, a `span` or a `div`.
- A title that opens a page (table row, card, list item) is an `ElfLink`. A clickable row adds `cursor-pointer` and a hover
  background on top of that link; it is never the only way in, because rows are not keyboard reachable.
- Icon-only actions get an `aria-label` and an `ElfTooltip`.
- Do not underline text that is not a link.

## Quiet controls

- Light or editorial forms: `variant="underline"` on `ElfInput`, `ElfTextarea`, `ElfSelectTrigger`, `ElfInputGroup` and
  `ElfNumberField`, always with a visible label above (`ElfField`).
- Dense filters and toolbars: `variant="soft"` and `size="sm"`.
- Secondary actions: `ElfButton variant="subtle"` (tinted, no border) or `variant="underline"` (inline text action).
  `morph` (pill to square) is a product-wide brand choice, not a per-button decoration.
- One surface style per form. Do not restyle the default field with classes to make it thinner.

## Motion, icons and copy

- No endless animation (pulse, float, bounce, shimmer) except loading indicators while loading. Everything you add stops
  under `prefers-reduced-motion`.
- Motion rules: ease-out (`--elf-ease-out`) for enter and exit, ease-in-out (`--elf-ease-in-out`) for things that move
  or morph, `--elf-ease` for hover. Durations from the tokens (instant 100, fast 150, base 200, slow 250ms), never over
  300ms, exits about 20% faster than enters. Popups scale from 0.95 (never 0) with `transform-origin` at the trigger.
  Animate transform and opacity only. Buttons press to `scale(0.97)`. No motion on what is used hundreds of times a day
  (command palette opened by keyboard).
- A status dot marks a real live state; no glow, no endless pulse.
- Icons name the thing next to them. No sparkles, stars, lightning, robots or magic wands as feature icons. If no icon
  fits, use none.
- Trailing arrows only on links that leave the page or move a flow forward.
- No emoji in UI text. No buzzwords ("seamless", "supercharge", "next-gen"). Say what the product does. Sentence case;
  no wide-tracked uppercase labels or monospace headings as decoration.

## Typography

- Do not leave the system sans on every heading. Each theme sets `--elf-font-sans`, `--elf-font-display` and `--elf-font-mono`
  (Tailwind `font-sans`, `font-display`, `font-mono`); the library never downloads fonts, so load the theme's recommended web
  font (`@nuxt/fonts` or `@fontsource/*`) and apply `font-sans` to the body and `font-display` to headings.
- Decisive size jumps and weight contrast; body measure about 65ch; `tabular-nums` for aligned or changing figures; the real
  "…" character; sentence case; emphasise with weight, not italics.
- Light text on a dark ground: slightly more line height and, for a thin face, one step more weight.

## Before you deliver

Run `bunx @xouyi/elfui audit --strict` and fix what it reports. Then check every item and report any you could not meet,
each with evidence (a file, a selector or a measured value):

- [ ] Direction stated (theme, dials) and taken from `DESIGN.md` or the user.
- [ ] One focal point per screen; primary colour only at the key moment.
- [ ] Squint test: blurred, the primary element, the secondary element and the main groups are still recognisable in order.
- [ ] Glass only as the floating layer over real content, no glass on glass; glow ≤ 1, Gradient Text ≤ 1, each with a reason.
- [ ] No invented data; placeholders are labelled.
- [ ] Empty, loading and error states name the cause and the next action.
- [ ] No decorative background patterns, eyebrow pills, stock AI icons, emoji or endless animation.
- [ ] Every link and button works; links are underlined, actions are buttons, no click handlers on plain text.
- [ ] Works in every theme the app ships, at 360px wide, with the keyboard only; no hard-coded colours or `dark:`.
- [ ] Broken on purpose first: long unbroken names, a one-letter name, huge numbers, empty and one-row lists, missing images. Do not run until green and ship; leave the result for human review.

Docs: https://xouyi.github.io/elfUI/docs/resources/anti-slop
