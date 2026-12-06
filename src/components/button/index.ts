import type { PrimitiveProps } from 'reka-ui'
import type { VariantProps } from 'class-variance-authority'
import type { HTMLAttributes } from 'vue'
import { cva } from 'class-variance-authority'
import { glassClasses } from '../../lib/glass'

export { default as Button } from './Button.vue'

export const buttonVariants = cva(
  'inline-flex shrink-0 items-center justify-center gap-2 rounded-md text-sm font-medium whitespace-nowrap transition-all outline-none focus-visible:border-ring focus-visible:ring-3 focus-visible:ring-ring/50 disabled:pointer-events-none disabled:opacity-50 aria-invalid:border-destructive aria-invalid:ring-destructive/30 [&_svg]:pointer-events-none [&_svg]:shrink-0 [&_svg:not([class*=size-])]:size-4',
  {
    variants: {
      variant: {
        default: 'bg-primary text-primary-foreground hover:bg-primary-hover',
        secondary: 'bg-secondary text-secondary-foreground hover:bg-secondary/80',
        outline: 'border border-outline bg-background hover:bg-accent hover:text-accent-foreground',
        ghost: 'hover:bg-accent hover:text-accent-foreground',
        destructive: 'bg-destructive text-destructive-foreground hover:bg-destructive/90 focus-visible:ring-destructive/40',
        link: 'text-primary underline-offset-4 hover:underline',
      },
      glow: {
        // The two shadows are built in styles.css from --elf-glow and the variant colour (--elf-glow-color).
        true: 'shadow-(--elf-glow-rest) hover:shadow-(--elf-glow-lift) focus-visible:shadow-(--elf-glow-lift) motion-reduce:transition-none forced-colors:shadow-none',
        false: '',
      },
      // The glass surface itself is added per variant in compoundVariants (the link variant has no surface).
      glass: {
        true: 'motion-reduce:transition-none',
        false: '',
      },
      size: {
        default: 'h-9 px-4 py-2 has-[>svg]:px-3',
        sm: 'h-8 gap-1.5 px-3 has-[>svg]:px-2.5',
        lg: 'h-10 px-6 has-[>svg]:px-4',
        icon: 'size-9',
      },
    },
    compoundVariants: [
      { variant: 'default', glow: true, class: '[--elf-glow-color:var(--elf-primary)]' },
      { variant: 'secondary', glow: true, class: '[--elf-glow-color:var(--elf-secondary-foreground)]' },
      { variant: 'outline', glow: true, class: '[--elf-glow-color:var(--elf-primary)]' },
      { variant: 'ghost', glow: true, class: '[--elf-glow-color:var(--elf-primary)]' },
      { variant: 'destructive', glow: true, class: '[--elf-glow-color:var(--elf-destructive)]' },
      { variant: 'link', glow: true, class: '[--elf-glow-color:var(--elf-primary)]' },
      // Glass buttons are translucent outline-like buttons: the glass surface, readable foreground text and a tinted edge or hover.
      { variant: 'default', glass: true, class: [glassClasses, 'border-primary/50 text-foreground hover:bg-primary/20 hover:text-foreground'] },
      { variant: 'secondary', glass: true, class: [glassClasses, 'border-secondary-foreground/25 text-foreground hover:bg-secondary/60 hover:text-foreground'] },
      { variant: 'outline', glass: true, class: [glassClasses, 'text-foreground hover:bg-foreground/10 hover:text-foreground'] },
      { variant: 'ghost', glass: true, class: [glassClasses, 'border-transparent text-foreground hover:bg-foreground/10 hover:text-foreground'] },
      { variant: 'destructive', glass: true, class: [glassClasses, 'border-destructive/60 text-foreground hover:bg-destructive/25 hover:text-foreground'] },
    ],
    defaultVariants: {
      variant: 'default',
      size: 'default',
      glow: false,
      glass: false,
    },
  },
)

export type ButtonVariants = VariantProps<typeof buttonVariants>

export interface ButtonProps extends PrimitiveProps {
  /** Visual style. */
  variant?: ButtonVariants['variant']
  /**
   * Adds a soft glow (box-shadow) in the colour of the variant, stronger on hover and keyboard focus. Its strength comes
   * from the theme token `--elf-glow`. It never changes the layout, is static under `prefers-reduced-motion` and is dropped in
   * forced-colors mode.
   */
  glow?: boolean
  /**
   * Frosted-glass surface: a translucent background with a backdrop blur, a soft edge and an inner top highlight, drawn
   * from the theme tokens `--elf-glass-*`. Use it over imagery or gradients and keep the text short. It falls back to the
   * opaque card surface when `backdrop-filter` is unsupported, under `prefers-reduced-transparency: reduce` and in forced-colors
   * mode. The element renders `data-glass`.
   */
  glass?: boolean
  /** Height and padding. Use `icon` for square icon-only buttons. */
  size?: ButtonVariants['size']
  /**
   * Busy state for an action in progress. Disables the button, sets `aria-busy="true"` and `data-loading`, and shows an
   * `ElfSpinner` before the label so the text stays and the button does not jump. An `icon` button swaps its icon for the
   * spinner and keeps its square size. With `asChild` the child is marked `aria-disabled` and no spinner is added.
   */
  loading?: boolean
  /** Extra classes, merged with the base classes through `cn()`. */
  class?: HTMLAttributes['class']
}
