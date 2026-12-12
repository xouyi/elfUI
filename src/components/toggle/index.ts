import type { VariantProps } from 'class-variance-authority'
import type { ToggleGroupItemProps as RekaToggleGroupItemProps, ToggleGroupRootProps, ToggleProps as RekaToggleProps } from 'reka-ui'
import type { HTMLAttributes, InjectionKey } from 'vue'
import { inject } from 'vue'
import { cva } from 'class-variance-authority'
import { glassClasses } from '../../lib/glass'

export { default as Toggle } from './Toggle.vue'
export { default as ToggleGroup } from './ToggleGroup.vue'
export { default as ToggleGroupItem } from './ToggleGroupItem.vue'

export const toggleVariants = cva(
  'inline-flex shrink-0 items-center justify-center gap-2 rounded-md text-sm font-medium whitespace-nowrap transition-[color,background-color,box-shadow,scale] duration-(--elf-duration-fast) ease-(--elf-ease) outline-none active:scale-[0.97] active:duration-(--elf-duration-instant) active:ease-(--elf-ease-out) motion-reduce:active:scale-100 hover:bg-muted hover:text-foreground focus-visible:border-ring focus-visible:ring-3 focus-visible:ring-ring/50 disabled:pointer-events-none disabled:opacity-50 data-[state=on]:bg-accent data-[state=on]:text-accent-foreground [&_svg]:pointer-events-none [&_svg]:shrink-0 [&_svg:not([class*=size-])]:size-4',
  {
    variants: {
      variant: {
        default: 'bg-transparent',
        outline: 'border border-outline bg-transparent hover:bg-accent hover:text-accent-foreground',
      },
      glass: {
        true: 'motion-reduce:transition-none',
        false: '',
      },
      size: {
        default: 'h-9 min-w-9 px-2.5',
        sm: 'h-8 min-w-8 px-2',
        lg: 'h-10 min-w-10 px-3',
      },
    },
    // A pressed glass toggle is a lighter pane with a clear edge; text stays text-foreground.
    compoundVariants: [
      { glass: true, class: [glassClasses, 'text-foreground hover:bg-foreground/10 hover:text-foreground data-[state=on]:border-foreground/50 data-[state=on]:bg-foreground/20 data-[state=on]:text-foreground'] },
    ],
    defaultVariants: {
      variant: 'default',
      size: 'default',
      glass: false,
    },
  },
)

export type ToggleVariants = VariantProps<typeof toggleVariants>

export interface ToggleProps extends RekaToggleProps {
  /** Visual style: `default` is borderless, `outline` adds a border. */
  variant?: ToggleVariants['variant']
  /** Height and padding. */
  size?: ToggleVariants['size']
  /**
   * Frosted-glass surface: a translucent background with a backdrop blur, a soft edge and an inner top highlight, drawn
   * from the theme tokens `--elf-glass-*`. Use it over imagery or gradients and keep the text short. It falls back to the
   * opaque surface when `backdrop-filter` is unsupported, under `prefers-reduced-transparency: reduce` and in
   * forced-colors mode. The toggle renders `data-glass`.
   */
  glass?: boolean
  /** Extra classes, merged with the base classes through `cn()`. */
  class?: HTMLAttributes['class']
}

export interface ToggleGroupProps extends ToggleGroupRootProps {
  /** Visual style shared by every item in the group. */
  variant?: ToggleVariants['variant']
  /** Size shared by every item in the group. */
  size?: ToggleVariants['size']
  /** Join the items into one segmented control (no gaps, shared borders) instead of separate buttons. */
  joined?: boolean
  /** Extra classes, merged with the base classes through `cn()`. */
  class?: HTMLAttributes['class']
}

export interface ToggleGroupItemExtraProps extends RekaToggleGroupItemProps {
  /** Overrides the group variant for this item. */
  variant?: ToggleVariants['variant']
  /** Overrides the group size for this item. */
  size?: ToggleVariants['size']
  /** Extra classes, merged with the base classes through `cn()`. */
  class?: HTMLAttributes['class']
}

/** Props of `ElfToggleGroupItem`. */
export type ToggleGroupItemProps = ToggleGroupItemExtraProps

export interface ToggleGroupContext {
  variant?: ToggleVariants['variant']
  size?: ToggleVariants['size']
  joined?: boolean
}

export const toggleGroupKey: InjectionKey<ToggleGroupContext> = Symbol('elf-toggle-group')

/** The state of the enclosing ToggleGroup (variant, size, joined), or an empty object outside one. */
export function useToggleGroupContext(): ToggleGroupContext {
  return inject(toggleGroupKey, {})
}
