import type { ElfTheme } from './themes'

/** What a shipped theme is and what it is for, with the dials its CSS declares. Meant for tools, pickers and agents. */
export interface ElfThemeMeta {
  /** Colour scheme of the theme. */
  scheme: 'dark' | 'light'
  /** One sentence on the look. */
  character: string
  /** The work it suits. */
  intendedUse: string
  /** `--elf-corner` */
  corner: 'round' | 'cut' | 'square'
  /** `--elf-rule` */
  rule: 'solid' | 'dashed' | 'dotted'
  /** `--elf-focus-style` */
  focusStyle: 'ring' | 'bar'
  /** `--elf-radius` */
  radius: string
}

/** Metadata of every theme in `elfThemes`. */
export const themeMeta: Readonly<Record<ElfTheme, ElfThemeMeta>> = {
  elf: { scheme: 'dark', character: 'Pure black neutral surfaces with a violet accent and rounded corners.', intendedUse: 'The default for general products and tools.', corner: 'round', rule: 'solid', focusStyle: 'ring', radius: '0.625rem' },
  nova: { scheme: 'dark', character: 'Obsidian black and gold with square geometry.', intendedUse: 'Competition, engineering and data-dense tools.', corner: 'square', rule: 'solid', focusStyle: 'ring', radius: '0px' },
  woodelf: { scheme: 'light', character: 'White surfaces, deep forest green and dotted rules.', intendedUse: 'Calm, content-first products read in daylight.', corner: 'round', rule: 'dotted', focusStyle: 'ring', radius: '0.5rem' },
  darkelf: { scheme: 'dark', character: 'Monochrome black, grey and white with an inset focus bar.', intendedUse: 'Neutral interfaces where the content brings the colour.', corner: 'round', rule: 'solid', focusStyle: 'bar', radius: '0.625rem' },
  seaelf: { scheme: 'light', character: 'White and deep sea blue with dashed rules and a focus bar.', intendedUse: 'Business software, dashboards and forms.', corner: 'round', rule: 'dashed', focusStyle: 'bar', radius: '0.75rem' },
  moonelf: { scheme: 'dark', character: 'Near-black night surfaces, moonlit blue and dotted rules.', intendedUse: 'Long sessions in monitoring and developer tools.', corner: 'round', rule: 'dotted', focusStyle: 'bar', radius: '0.625rem' },
  sunelf: { scheme: 'light', character: 'Warm cream and sun orange with a serif display face and dashed rules.', intendedUse: 'Editorial pages, community and learning sites.', corner: 'round', rule: 'dashed', focusStyle: 'ring', radius: '0.5rem' },
  snowelf: { scheme: 'light', character: 'Snow white and icy blue, extra round, with dotted rules.', intendedUse: 'Friendly consumer and onboarding screens.', corner: 'round', rule: 'dotted', focusStyle: 'ring', radius: '1rem' },
  vampirelf: { scheme: 'dark', character: 'Pitch black and blood red with one cut corner and an inset focus bar.', intendedUse: 'Games, events and bold personal projects.', corner: 'cut', rule: 'solid', focusStyle: 'bar', radius: '0.375rem' },
  highelf: { scheme: 'dark', character: 'Playful indigo night with teal, magenta and dashed rules.', intendedUse: 'Creative and youth-facing products.', corner: 'round', rule: 'dashed', focusStyle: 'ring', radius: '1rem' },
  forestelf: { scheme: 'dark', character: 'Green-black surfaces with an emerald accent and dashed rules.', intendedUse: 'Terminals, finance and operations tools used in the dark.', corner: 'round', rule: 'dashed', focusStyle: 'ring', radius: '0.5rem' },
  bloomelf: { scheme: 'light', character: 'Blush white and rose with soft round corners.', intendedUse: 'Warm consumer products: lifestyle, wellness and shops.', corner: 'round', rule: 'solid', focusStyle: 'ring', radius: '0.875rem' },
  scrollelf: { scheme: 'light', character: 'Warm paper and ink brown with serif headings and dotted rules.', intendedUse: 'Long reading: documentation, journals and archives.', corner: 'round', rule: 'dotted', focusStyle: 'ring', radius: '0.25rem' },
}
