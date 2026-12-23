import type { PrimitiveProps } from 'reka-ui'
import type { VariantProps } from 'class-variance-authority'
import type { HTMLAttributes } from 'vue'
import type { SeparatorProps } from '../separator'
import { cva } from 'class-variance-authority'

export { default as ButtonGroup } from './ButtonGroup.vue'
export { default as ButtonGroupSeparator } from './ButtonGroupSeparator.vue'
export { default as ButtonGroupText } from './ButtonGroupText.vue'

/**
 * The group only squares the inner corners and drops the doubled inner border, so the outer corners keep the theme radius.
 * `ElfSelectTrigger` is followed by a hidden native select inside a form, hence the `nth-last-child(2)` rules.
 */
export const buttonGroupVariants = cva(
  'flex w-fit max-w-full items-stretch has-[>[data-slot=button-group]]:gap-2 [&>*]:min-w-0 [&>:not([data-slot=button-group-separator],[data-size=icon])]:shrink [&>*:focus-visible]:relative [&>*:focus-visible]:z-10 [&>[data-slot]:active]:scale-100 [&>input]:flex-1 [&>[data-slot=select-trigger]]:w-auto [&>[data-slot=native-select-wrapper]]:w-auto',
  {
    variants: {
      orientation: {
        horizontal: '[&>*:not(:first-child)]:rounded-s-none [&>*:not(:first-child)]:border-s-0 [&>*:not(:last-child)]:rounded-e-none [&>[data-slot=native-select-wrapper]:not(:first-child)>select]:rounded-s-none [&>[data-slot=native-select-wrapper]:not(:first-child)>select]:border-s-0 [&>[data-slot=native-select-wrapper]:not(:last-child)>select]:rounded-e-none [&>[data-slot=select-trigger]:nth-last-child(2):has(+select)]:rounded-e-md',
        vertical: 'flex-col [&>*:not(:first-child)]:rounded-t-none [&>*:not(:first-child)]:border-t-0 [&>*:not(:last-child)]:rounded-b-none [&>[data-slot=native-select-wrapper]:not(:first-child)>select]:rounded-t-none [&>[data-slot=native-select-wrapper]:not(:first-child)>select]:border-t-0 [&>[data-slot=native-select-wrapper]:not(:last-child)>select]:rounded-b-none [&>[data-slot=select-trigger]:nth-last-child(2):has(+select)]:rounded-b-md',
      },
    },
    defaultVariants: {
      orientation: 'horizontal',
    },
  },
)

export type ButtonGroupVariants = VariantProps<typeof buttonGroupVariants>

export interface ButtonGroupProps extends PrimitiveProps {
  /** Join the controls in a row (`horizontal`) or a column (`vertical`). */
  orientation?: ButtonGroupVariants['orientation']
  /** Extra classes, merged with the base classes through `cn()`. */
  class?: HTMLAttributes['class']
}

export interface ButtonGroupSeparatorProps extends SeparatorProps {}

export interface ButtonGroupTextProps extends PrimitiveProps {
  /** Extra classes, merged with the base classes through `cn()`. */
  class?: HTMLAttributes['class']
}
