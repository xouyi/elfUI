import type { PrimitiveProps } from 'reka-ui'
import type { VariantProps } from 'class-variance-authority'
import type { HTMLAttributes } from 'vue'
import { cva } from 'class-variance-authority'
import { glassClasses } from '../../lib/glass'

export { default as StatCard } from './StatCard.vue'
export { default as StatCardLink } from './StatCardLink.vue'

export const statCardVariants = cva(
  'group/stat relative flex min-w-0 flex-col gap-1 rounded-xl border bg-card p-5 text-card-foreground shadow-sm has-[[data-slot=stat-card-link]]:transition-colors has-[[data-slot=stat-card-link]]:hover:bg-accent/50 has-[[data-slot=stat-card-link]:focus-visible]:border-ring has-[[data-slot=stat-card-link]:focus-visible]:ring-3 has-[[data-slot=stat-card-link]:focus-visible]:ring-ring/50',
  {
    variants: {
      variant: {
        default: '',
        success: 'border-success/40',
        warning: 'border-warning/40',
        destructive: 'border-destructive/50',
      },
      glass: {
        true: glassClasses,
        false: '',
      },
    },
    compoundVariants: [
      // The glass edge is replaced by the variant's tinted edge so the meaning survives.
      { variant: 'success', glass: true, class: 'border-success/40' },
      { variant: 'warning', glass: true, class: 'border-warning/40' },
      { variant: 'destructive', glass: true, class: 'border-destructive/50' },
    ],
    defaultVariants: {
      variant: 'default',
      glass: false,
    },
  },
)

export type StatCardVariants = VariantProps<typeof statCardVariants>

/** Direction of the change shown by the trend. */
export type StatCardTrendDirection = 'up' | 'down' | 'flat'

export interface StatCardProps {
  /** Short name of the metric. Names the card for assistive technology. Replace the markup with the `label` slot. */
  label?: string
  /** The figure. Numbers are formatted by you, so pass the exact text you want shown (for example `1.284` or `%92`). */
  value?: string | number
  /** Supporting text under the value, such as the comparison period. */
  hint?: string
  /** Change since the last period, for example `+12%`. Shown with an arrow for `trendDirection`. */
  trend?: string
  /** Arrow shown next to the trend. */
  trendDirection?: StatCardTrendDirection
  /**
   * Accessible description of the trend, for example `up 12 percent since last week`. Read instead of the bare trend
   * text. Defaults to the trend text.
   */
  trendLabel?: string
  /**
   * Meaning of the card: tints the border and the trend. The meaning is never carried by colour alone, so keep the
   * trend text or hint explicit.
   */
  variant?: StatCardVariants['variant']
  /**
   * Frosted-glass surface: a translucent background with a backdrop blur, a soft edge and an inner top highlight, drawn
   * from the theme tokens `--elf-glass-*`. The variant stays visible as a tinted edge. It falls back to the opaque card
   * surface when `backdrop-filter` is unsupported, under `prefers-reduced-transparency: reduce` and in forced-colors
   * mode. The element renders `data-glass`.
   */
  glass?: boolean
  /**
   * Marks the value as sample data: the card gets a dashed edge and a visible "Sample" marker, and screen readers are told
   * the value is sample data. Use it for design, demo and empty-state screens so an invented figure is never read as a
   * measurement. The marker text follows the locale; `placeholderLabel` replaces it.
   */
  placeholder?: boolean
  /** Visible text of the sample marker. Defaults to the locale's "Sample". */
  placeholderLabel?: string
  /** Show skeletons instead of the value, hint and trend and set `aria-busy`. */
  loading?: boolean
  /** Text announced while loading. */
  loadingLabel?: string
  /** Extra classes, merged with the base classes through `cn()`. */
  class?: HTMLAttributes['class']
}

export interface StatCardLinkProps extends Pick<PrimitiveProps, 'as' | 'asChild'> {
  /** Extra classes, merged with the base classes through `cn()`. */
  class?: HTMLAttributes['class']
}
