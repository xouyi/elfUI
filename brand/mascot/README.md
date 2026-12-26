# ElfUI mascot: the archer

The archer is ElfUI's first mascot character, an elf archer drawn in the brand violet (`#A78BFA` accents). She is a
decorative identity motif for the docs site; the message of a screen is always carried by text, never by the mascot.

## Files

| Location | Contents |
| :-- | :-- |
| `apps/docs/public/mascot/archer/<pose>.webp` | Full-size transparent WebP (retina and large display) |
| `apps/docs/public/mascot/archer/<pose>@sm.webp` | Half size, for display at 200 px or less |
| `brand/mascot/archer/manifest.json` | Size, seat line and intended use of every pose |
| `brand/mascot/archer/character-sheet.png` | The approved character sheet; the only reference for new poses |

## Poses

`seat` is the position of the seat line from the top of the image, in percent. When the character sits on a box, that line
is aligned with the box's top edge and everything below it (legs, braid) hangs over the box.

| Pose | Size (px) | Seat | Use |
| :-- | :-- | --: | :-- |
| `sit-wave` | 775×861 | 63% | Sitting on a card, greeting (landing page form) |
| `sit-swing` | 740×1103 | 59% | Sitting on a card or code block |
| `sit-think` | 661×856 | 64% | Search, no results (search dialog) |
| `sit-sleep` | 448×753 | 64% | Loading, empty state |
| `sit-read` | 573×740 | 72% | Docs sidebar, guides (end of the docs sidebar) |
| `lean-top` | 584×755 | 69% | Peeking over a card's top edge |
| `sit-sad` | 826×867 | 99% | Error, 404 (error page) |
| `lie-top` | 1272×717 | 99% | Lying on a banner or footer (landing page install commands) |
| `stand-front`, `stand-34`, `stand-side`, `stand-back` | about 230–363×730 | 99% | Introductions, section transitions, closing |

## Using it on the site

`apps/docs/app/components/AppMascot.vue` renders a pose: `<AppMascot pose="sit-wave" :height="220" />` sits on the top
edge of the nearest `relative` ancestor; `inline` renders a plain block image. The component sets `width` and `height` to
avoid layout shift, uses the `@sm` file at 200 px or less, and lazy-loads.

## Rules

- **Dark backgrounds only.** The art is cut against black, so its edges show on light surfaces. `AppMascot` hides it in
  the light themes (woodelf, seaelf, sunelf, snowelf, bloomelf, scrollelf).
- **Decorative.** `alt=""` and `aria-hidden="true"`; never the only carrier of a message.
- **Size.** At most about 450 px tall; the `@sm` file is enough at 200 px or less.
- **Mobile.** Seated poses are hidden below 640 px so they never cover content.
- **Motion.** None by default. Any motion added later must stop under `prefers-reduced-motion`.
- At most one or two poses per page. Do not stretch, mirror (the bow and braid would switch sides), recolour or add
  effects or shadows.
- The images were generated with an image model and have not been checked for commercial use or similarity.
