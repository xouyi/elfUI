/**
 * Classes that turn a surface into frosted glass. Merge them LAST (before the consumer's own `class`) through `cn()`
 * so tailwind-merge replaces the component's opaque `bg-*`, `border-*` and `shadow-*` and consumers can still override.
 *
 * They read the theme tokens `--elf-glass-bg`, `--elf-glass-border`, `--elf-glass-blur`, `--elf-glass-highlight` (inner top light plus a soft
 * drop shadow) and `--elf-glass-sheen` (a diagonal light reflection painted over the translucent colour).
 * The element must also carry `data-glass`: `styles.css` uses it to fall back to the opaque card surface when
 * `backdrop-filter` is unsupported, under `prefers-reduced-transparency: reduce` and in forced-colors mode.
 */
export const glassClasses = 'border border-(color:--elf-glass-border) bg-(color:--elf-glass-bg) shadow-(--elf-glass-highlight) bg-(image:--elf-glass-sheen) backdrop-blur-(--elf-glass-blur) backdrop-saturate-180'
