import type { PrimitiveProps } from 'reka-ui'
import type { VariantProps } from 'class-variance-authority'
import type { HTMLAttributes, InjectionKey } from 'vue'
import type { SeparatorProps } from '../separator'
import { cva } from 'class-variance-authority'

export { default as Item } from './Item.vue'
export { default as ItemActions } from './ItemActions.vue'
export { default as ItemContent } from './ItemContent.vue'
export { default as ItemDescription } from './ItemDescription.vue'
export { default as ItemFooter } from './ItemFooter.vue'
export { default as ItemGroup } from './ItemGroup.vue'
export { default as ItemHeader } from './ItemHeader.vue'
export { default as ItemMedia } from './ItemMedia.vue'
export { default as ItemSeparator } from './ItemSeparator.vue'
export { default as ItemTitle } from './ItemTitle.vue'

/** True for items that sit directly in an `ElfItemGroup`; they wrap themselves in a `listitem`. */
export const itemGroupKey: InjectionKey<boolean> = Symbol('elf-item-group')

export const itemVariants = cva(
  'group/item flex w-full min-w-0 flex-wrap items-center rounded-md border border-transparent text-start text-sm text-foreground transition-[background-color,border-color,box-shadow] duration-(--elf-duration-fast) outline-none focus-visible:border-ring focus-visible:ring-3 focus-visible:ring-ring/50 [a&]:cursor-pointer [a&]:hover:bg-muted [button&]:cursor-pointer [button&]:hover:bg-muted',
  {
    variants: {
      variant: {
        default: '',
        outline: 'border-border',
        muted: 'bg-muted/50',
      },
      size: {
        default: 'gap-4 p-4',
        sm: 'gap-2.5 px-4 py-3',
      },
    },
    defaultVariants: {
      variant: 'default',
      size: 'default',
    },
  },
)

export const itemMediaVariants = cva(
  'flex shrink-0 items-center justify-center gap-2 group-has-[[data-slot=item-description]]/item:self-start [&_svg]:pointer-events-none',
  {
    variants: {
      variant: {
        default: '',
        icon: 'size-8 rounded-sm border border-border bg-muted [&_svg:not([class*=size-])]:size-4',
        image: 'size-10 overflow-hidden rounded-sm [&_img]:size-full [&_img]:object-cover [&_svg]:size-full',
      },
    },
    defaultVariants: {
      variant: 'default',
    },
  },
)

export type ItemVariants = VariantProps<typeof itemVariants>
export type ItemMediaVariants = VariantProps<typeof itemMediaVariants>

export interface ItemProps extends PrimitiveProps {
  /** Surface: `default` is borderless, `outline` has a border, `muted` a quiet fill. */
  variant?: ItemVariants['variant']
  /** Padding and gap. */
  size?: ItemVariants['size']
  /** Extra classes, merged with the base classes through `cn()`. */
  class?: HTMLAttributes['class']
}

export interface ItemMediaProps extends PrimitiveProps {
  /** `icon` draws a bordered square around an icon, `image` crops an image to a square. */
  variant?: ItemMediaVariants['variant']
  /** Extra classes, merged with the base classes through `cn()`. */
  class?: HTMLAttributes['class']
}

export interface ItemPartProps extends PrimitiveProps {
  /** Extra classes, merged with the base classes through `cn()`. */
  class?: HTMLAttributes['class']
}

export interface ItemActionsProps extends ItemPartProps {}
export interface ItemContentProps extends ItemPartProps {}
export interface ItemDescriptionProps extends ItemPartProps {}
export interface ItemFooterProps extends ItemPartProps {}
export interface ItemGroupProps extends ItemPartProps {}
export interface ItemHeaderProps extends ItemPartProps {}
export interface ItemTitleProps extends ItemPartProps {}

export interface ItemSeparatorProps extends SeparatorProps {}
