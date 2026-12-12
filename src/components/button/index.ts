import type { PrimitiveProps } from 'reka-ui'
import type { VariantProps } from 'class-variance-authority'
import type { HTMLAttributes } from 'vue'
import { cva } from 'class-variance-authority'
import { glassClasses } from '../../lib/glass'

export { default as Button } from './Button.vue'

export const buttonVariants = cva(
  'inline-flex shrink-0 items-center justify-center max-w-full gap-2 rounded-md text-center text-sm font-medium wrap-anywhere transition-[color,background-color,border-color,box-shadow,border-radius,scale,text-decoration-color] duration-(--elf-duration-fast) ease-(--elf-ease) outline-none focus-visible:border-ring focus-visible:ring-3 focus-visible:ring-ring/50 disabled:pointer-events-none disabled:opacity-50 aria-invalid:border-destructive aria-invalid:ring-destructive/30 [&_svg]:pointer-events-none [&_svg]:shrink-0 [&_svg:not([class*=size-])]:size-4',
  {
    variants: {
      variant: {
        default: 'bg-primary text-primary-foreground hover:bg-primary-hover active:scale-[0.97] active:duration-(--elf-duration-instant) active:ease-(--elf-ease-out) motion-reduce:active:scale-100',
        secondary: 'bg-secondary text-secondary-foreground hover:bg-secondary/80 active:scale-[0.97] active:duration-(--elf-duration-instant) active:ease-(--elf-ease-out) motion-reduce:active:scale-100',
        outline: 'border border-outline bg-background hover:bg-accent hover:text-accent-foreground active:scale-[0.97] active:duration-(--elf-duration-instant) active:ease-(--elf-ease-out) motion-reduce:active:scale-100',
        ghost: 'hover:bg-accent hover:text-accent-foreground active:scale-[0.97] active:duration-(--elf-duration-instant) active:ease-(--elf-ease-out) motion-reduce:active:scale-100',
        destructive: 'bg-destructive text-destructive-foreground hover:bg-destructive/90 focus-visible:ring-destructive/40 active:scale-[0.97] active:duration-(--elf-duration-instant) active:ease-(--elf-ease-out) motion-reduce:active:scale-100',
        link: 'text-primary underline-offset-4 hover:underline',
        // Quiet: a faint primary tint and no border. Text stays `foreground`, so it reads in every theme.
        subtle: 'bg-primary/10 text-foreground hover:bg-primary/20 active:bg-primary/25 active:scale-[0.97] active:duration-(--elf-duration-instant) active:ease-(--elf-ease-out) motion-reduce:active:scale-100',
        // A text button that always shows it is clickable: a 1px underline that thickens to 2px on hover.
        underline: 'text-foreground underline decoration-1 underline-offset-4 hover:decoration-2 active:text-muted-foreground',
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
      // Pill at rest, square on hover and keyboard focus. Radius only; the theme's motion rules still apply.
      morph: {
        // The radius is capped at half the tallest button height, so the transition moves from the first frame instead of
        // sitting at a clamped 9999px. In nova the pill token is 0px, so the button stays square.
        true: 'rounded-[min(var(--elf-radius-pill),1.25rem)] duration-(--elf-duration-base) ease-(--elf-ease-in-out) hover:rounded-none focus-visible:rounded-none motion-reduce:transition-none',
        false: '',
      },
      size: {
        default: 'min-h-9 px-4 py-2 has-[>svg]:px-3',
        sm: 'min-h-8 gap-1.5 px-3 has-[>svg]:px-2.5',
        lg: 'min-h-10 px-6 has-[>svg]:px-4',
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
      { variant: 'subtle', glow: true, class: '[--elf-glow-color:var(--elf-primary)]' },
      { variant: 'underline', glow: true, class: '[--elf-glow-color:var(--elf-primary)]' },
      // Glass buttons are translucent outline-like buttons: the glass surface, readable foreground text and a tinted edge or hover.
      { variant: 'default', glass: true, class: [glassClasses, 'border-primary/50 text-foreground hover:bg-primary/20 hover:text-foreground'] },
      { variant: 'secondary', glass: true, class: [glassClasses, 'border-secondary-foreground/25 text-foreground hover:bg-secondary/60 hover:text-foreground'] },
      { variant: 'outline', glass: true, class: [glassClasses, 'text-foreground hover:bg-foreground/10 hover:text-foreground'] },
      { variant: 'ghost', glass: true, class: [glassClasses, 'border-transparent text-foreground hover:bg-foreground/10 hover:text-foreground'] },
      { variant: 'destructive', glass: true, class: [glassClasses, 'border-destructive/60 text-foreground hover:bg-destructive/25 hover:text-foreground'] },
      { variant: 'subtle', glass: true, class: [glassClasses, 'border-transparent text-foreground hover:bg-primary/20 hover:text-foreground'] },
      // The underline button is inline text: no box padding, its own height, and a small radius for the focus ring.
      { variant: 'underline', class: 'h-auto rounded-sm px-0 py-0.5 has-[>svg]:px-0' },
    ],
    defaultVariants: {
      variant: 'default',
      size: 'default',
      glow: false,
      glass: false,
      morph: false,
    },
  },
)

export type ButtonVariants = VariantProps<typeof buttonVariants>

export interface ButtonProps extends PrimitiveProps {
  /**
   * Visual style. `default` is the one primary action; `secondary`, `outline` and `ghost` step down from it. `subtle` is a
   * quiet tinted fill with no border for secondary actions in dense places. `underline` is a text button with a visible
   * underline that thickens on hover, for inline and secondary actions; `link` shows its underline only on hover. Use
   * `ElfLink` (or `as-child` with an anchor) when the action navigates.
   */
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
  /**
   * Pill-shaped at rest; the corners turn square on hover and keyboard focus (a 200ms radius transition, none under
   * `prefers-reduced-motion`). The pill radius comes from the theme token `--elf-radius-pill`, so in `nova` (0px) the button
   * stays square and nothing moves. The button renders `data-morph`.
   */
  morph?: boolean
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
