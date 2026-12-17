import type { VariantProps } from 'class-variance-authority'
import type { HTMLAttributes } from 'vue'
import { cva } from 'class-variance-authority'

export { default as RankList } from './RankList.vue'

/** One row. The selected row is the one the move buttons act on; the dragged row keeps the same fill. */
export const rankListItemVariants = cva(
  'flex min-h-11 items-center gap-1 rounded-md ps-1 pe-3 text-sm outline-none transition-colors duration-(--elf-duration-fast) ease-(--elf-ease) focus-visible:ring-3 focus-visible:ring-ring/50 motion-reduce:transition-none forced-colors:border forced-colors:border-transparent forced-colors:aria-selected:border-[Highlight]',
  {
    variants: {
      state: {
        idle: 'bg-muted/40 hover:bg-accent/60',
        selected: 'bg-accent',
      },
    },
    defaultVariants: {
      state: 'idle',
    },
  },
)

export type RankListItemVariants = VariantProps<typeof rankListItemVariants>

export interface RankListProps<T = unknown> {
  /**
   * Which value identifies an item: a property name, or a function that returns a string or number. Needed for object
   * items so that focus and the selection follow an item when it moves. Primitive items are their own key.
   */
  itemKey?: (T extends object ? keyof T & string : never) | ((item: T) => string | number)
  /** Accessible name of the list ("Priority order"). */
  label: string
  /** Turns off dragging, the keyboard moves and the move buttons. The items can still be focused and read. */
  disabled?: boolean
  /** Extra classes for the whole component, merged with the base classes through `cn()`. */
  class?: HTMLAttributes['class']
}
