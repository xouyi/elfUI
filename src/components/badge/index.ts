import type { PrimitiveProps } from 'reka-ui'
import type { VariantProps } from 'class-variance-authority'
import type { HTMLAttributes } from 'vue'
import { cva } from 'class-variance-authority'
import { glassClasses } from '../../lib/glass'

export { default as Badge } from './Badge.vue'

export const badgeVariants = cva(
  'inline-flex w-fit max-w-full shrink-0 items-center justify-center gap-1 overflow-hidden rounded-badge border px-2 py-0.5 text-center text-xs font-medium wrap-anywhere transition-[color,box-shadow] focus-visible:border-ring focus-visible:ring-3 focus-visible:ring-ring/50 [&>svg]:pointer-events-none [&>svg]:size-3',
  {
    variants: {
      variant: {
        default: 'border-transparent bg-primary text-primary-foreground [a&]:hover:bg-primary-hover',
        secondary: 'border-transparent bg-secondary text-secondary-foreground [a&]:hover:bg-secondary/90',
        outline: 'border-border text-foreground [a&]:hover:bg-accent [a&]:hover:text-accent-foreground',
        destructive: 'border-transparent bg-destructive text-destructive-foreground [a&]:hover:bg-destructive/90',
        success: 'border-transparent bg-success text-success-foreground [a&]:hover:bg-success/90',
        warning: 'border-transparent bg-warning text-warning-foreground [a&]:hover:bg-warning/90',
        info: 'border-transparent bg-info text-info-foreground [a&]:hover:bg-info/90',
      },
      // The glass surface is added per variant in compoundVariants, where the variant keeps a tinted edge.
      glass: {
        true: '',
        false: '',
      },
    },
    compoundVariants: [
      { variant: 'default', glass: true, class: [glassClasses, 'border-primary/50 text-foreground [a&]:hover:bg-primary/20'] },
      { variant: 'secondary', glass: true, class: [glassClasses, 'text-foreground [a&]:hover:bg-secondary/60'] },
      { variant: 'outline', glass: true, class: [glassClasses, 'text-foreground [a&]:hover:bg-foreground/10 [a&]:hover:text-foreground'] },
      { variant: 'destructive', glass: true, class: [glassClasses, 'border-destructive/60 text-foreground [a&]:hover:bg-destructive/25'] },
      { variant: 'success', glass: true, class: [glassClasses, 'border-success/60 text-foreground [a&]:hover:bg-success/25'] },
      { variant: 'warning', glass: true, class: [glassClasses, 'border-warning/60 text-foreground [a&]:hover:bg-warning/25'] },
      { variant: 'info', glass: true, class: [glassClasses, 'border-info/60 text-foreground [a&]:hover:bg-info/25'] },
    ],
    defaultVariants: {
      variant: 'default',
      glass: false,
    },
  },
)

export type BadgeVariants = VariantProps<typeof badgeVariants>

export interface BadgeProps extends PrimitiveProps {
  /** Visual style. */
  variant?: BadgeVariants['variant']
  /**
   * Frosted-glass surface: a translucent background with a backdrop blur, a soft edge and an inner top highlight, drawn
   * from the theme tokens `--elf-glass-*`. The variant stays visible as a tinted edge. It falls back to the opaque card
   * surface when `backdrop-filter` is unsupported, under `prefers-reduced-transparency: reduce` and in forced-colors mode.
   * The element renders `data-glass`.
   */
  glass?: boolean
  /** Extra classes, merged with the base classes through `cn()`. */
  class?: HTMLAttributes['class']
}
