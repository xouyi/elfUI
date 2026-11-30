/**
 * Classes that turn a surface into frosted glass. Merge them LAST (before the consumer's own `class`) through `cn()`
 * so tailwind-merge replaces the component's opaque `bg-*`, `border-*` and `shadow-*` and consumers can still override.
 *
 * They read the theme tokens `--elf-glass-bg`, `--elf-glass-border`, `--elf-glass-blur` and `--elf-glass-highlight`.
 * The element must also carry `data-glass`: `styles.css` uses it to fall back to the opaque card surface when
 * `backdrop-filter` is unsupported, under `prefers-reduced-transparency: reduce` and in forced-colors mode.
 */
export const glassClasses = 'border border-(color:--elf-glass-border) bg-(color:--elf-glass-bg) shadow-(--elf-glass-highlight) backdrop-blur-(--elf-glass-blur) backdrop-saturate-150'
