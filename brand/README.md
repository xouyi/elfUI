# ElfUI brand assets

The ElfUI logo: a leaf-shaped, slightly slanted eye with a vertical pupil (the symbol) and the drawn "ElfUI" wordmark. The
wordmark is a vector path, not a font: use the files, never re-type it. `overview.png` shows every version at a glance.

## Which file to use

| Need | File |
| :--- | :--- |
| Header on a dark background | `color/elfui-horizontal-color-dark.svg` |
| Header on a light background | `color/elfui-horizontal-color-light.svg` |
| Symbol only (the name is HTML text) | `color/elfui-symbol-color.svg` |
| Icons at 32 px or smaller | `color/elfui-symbol-small-color.svg` |
| README header | `color/elfui-horizontal-color-dark-1200.png` or `-light-1200.png` |
| Square area, avatar, social profile | `symbol/elfui-symbol-app-icon.svg` |
| Tall area (cover, splash) | `color/elfui-stacked-color-dark.svg` |
| One colour, black | `horizontal/elfui-horizontal-black.svg`, `symbol/elfui-symbol-black.svg` |
| One colour, white on dark | `horizontal/elfui-horizontal-white.svg`, `symbol/elfui-symbol-white.svg` |
| Browser tab | `symbol/favicon.svg` and `symbol/favicon.ico` |
| PWA and home screen | `symbol/icon-192.png`, `icon-512.png`, `maskable-512.png`, `apple-touch-icon.png` |
| Your own colour (`currentColor`) | `elfui-symbol.svg` (the black master) |

The five SVGs at the top level are the masters; everything else is derived from them. The docs site uses the masters inline
in `apps/docs/app/components/AppLogo.vue` (symbol in the theme's primary colour, wordmark in the foreground colour) and the
icon set in `apps/docs/public/`.

## Colours

| Role | Hex | Use |
| :--- | :--- | :--- |
| Violet on dark | `#A78BFA` | Symbol on dark backgrounds |
| Violet on light | `#7C3AED` | Symbol on light backgrounds |
| Black | `#000000` | Background, icon tile |
| Ink | `#0A0A0A` | Wordmark on light backgrounds |
| White | `#FFFFFF` | Wordmark on dark backgrounds |

## Rules

- Clear space: at least the height of the pupil (about a third of the symbol height) around the logo.
- Minimum size: symbol 16 px, horizontal lockup 80 px wide. Use the small cut at 32 px and below.
- Backgrounds: black, very dark grey or white. On photos or patterns use the one-colour white version.
- Do not stretch, rotate or straighten the logo (the 15° slant is part of the design), and do not add shadows, gradients,
  outlines or glows.
- Do not fill or round the pupil, and do not put the violet symbol on violet or mid-tone backgrounds.
- Keep the spacing and size ratio of symbol and wordmark from the lockup files.
- Do not scale up the PNGs; render a larger size from the SVG, for example
  `rsvg-convert -w 1200 color/elfui-horizontal-color-dark.svg -o elfui-1200.png`.
- When embedding the symbol in a component, keep `fill-rule="evenodd"` and the `transform`: the pupil cut-out and the slant
  depend on them.
