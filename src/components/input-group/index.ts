import type { VariantProps } from 'class-variance-authority'
import type { PrimitiveProps } from 'reka-ui'
import type { HTMLAttributes } from 'vue'
import { cva } from 'class-variance-authority'

export { default as InputGroup } from './InputGroup.vue'
export { default as InputGroupAddon } from './InputGroupAddon.vue'
export { default as InputGroupButton } from './InputGroupButton.vue'
export { default as InputGroupText } from './InputGroupText.vue'

/**
 * The group is the field surface: the wrapped `ElfInput` or `ElfTextarea` loses its own border, background and ring, and the
 * group shows one border and one focus ring (or invalid ring) for the whole composition. Only the text control draws the focus
 * ring, so a button inside the group keeps its own.
 */
export const inputGroupClass = [
  'group/input-group relative flex w-full min-w-0 items-center rounded-md border border-field bg-field-bg text-base text-foreground transition-[color,box-shadow] md:text-sm',
  'has-[input:focus-visible,textarea:focus-visible]:border-ring has-[input:focus-visible,textarea:focus-visible]:ring-3 has-[input:focus-visible,textarea:focus-visible]:ring-ring/50',
  'has-[input[aria-invalid=true],textarea[aria-invalid=true]]:border-destructive has-[input[aria-invalid=true],textarea[aria-invalid=true]]:ring-destructive/30',
  'has-[input:disabled,textarea:disabled]:cursor-not-allowed has-[input:disabled,textarea:disabled]:opacity-50',
  'has-[>[data-align=block-start]]:h-auto has-[>[data-align=block-start]]:flex-col has-[>[data-align=block-end]]:h-auto has-[>[data-align=block-end]]:flex-col has-[>textarea]:h-auto',
  'h-9',
  // The wrapped control: no surface of its own.
  '[&>input]:h-full [&>input]:min-w-0 [&>input]:flex-1 [&>input]:rounded-none [&>input]:border-0 [&>input]:bg-transparent [&>input]:shadow-none [&>input]:ring-0 [&>input]:backdrop-blur-none [&>input]:focus-visible:ring-0 [&>input]:aria-invalid:ring-0',
  '[&>textarea]:min-h-16 [&>textarea]:flex-1 [&>textarea]:resize-none [&>textarea]:rounded-none [&>textarea]:border-0 [&>textarea]:bg-transparent [&>textarea]:py-3 [&>textarea]:shadow-none [&>textarea]:ring-0 [&>textarea]:backdrop-blur-none [&>textarea]:focus-visible:ring-0 [&>textarea]:aria-invalid:ring-0',
  'has-[>[data-align=start]]:[&>input]:ps-2 has-[>[data-align=end]]:[&>input]:pe-2',
].join(' ')

/**
 * Classes each non-default `variant` of `ElfInputGroup` adds on top of `inputGroupClass` (merged through tailwind-merge, so
 * the default group keeps exactly the classes it always had). `underline` draws only a bottom rule, drops the radius, the
 * background and the horizontal padding of the control and the inline addons, and turns the rule `ring` and 2px thick
 * while the text control has keyboard focus. `soft` is a borderless muted fill.
 */
export const inputGroupVariantClasses = {
  default: '',
  underline: [
    'rounded-none border-x-0 border-t-0 bg-transparent',
    'has-[input:focus-visible,textarea:focus-visible]:ring-0 has-[input:focus-visible,textarea:focus-visible]:shadow-[inset_0_-1px_0_var(--color-ring)] forced-colors:has-[input:focus-visible,textarea:focus-visible]:border-b-2',
    'has-[input[aria-invalid=true],textarea[aria-invalid=true]]:has-[input:focus-visible,textarea:focus-visible]:shadow-[inset_0_-1px_0_var(--color-destructive)]',
    '[&>input]:px-0 [&>textarea]:px-0 [&>[data-align=start]]:ps-0 [&>[data-align=end]]:pe-0 [&>[data-align=block-start]]:px-0 [&>[data-align=block-end]]:px-0',
  ].join(' '),
  soft: 'border-transparent bg-muted',
} as const

/** Surface style of `ElfInputGroup`. */
export type InputGroupVariant = keyof typeof inputGroupVariantClasses

export const inputGroupAddonVariants = cva(
  'flex cursor-text items-center justify-center gap-2 text-sm font-medium text-muted-foreground select-none group-data-[disabled]/input-group:opacity-50 [&_svg:not([class*=size-])]:size-4 [&>kbd]:rounded-sm',
  {
    variants: {
      align: {
        'start': 'order-first ps-3',
        'end': 'order-last pe-3',
        'block-start': 'order-first w-full justify-start px-3 pt-3',
        'block-end': 'order-last w-full justify-start px-3 pb-3',
      },
    },
    defaultVariants: {
      align: 'start',
    },
  },
)

export type InputGroupAddonVariants = VariantProps<typeof inputGroupAddonVariants>

export const inputGroupButtonVariants = cva(
  'gap-2 text-sm shadow-none',
  {
    variants: {
      size: {
        'xs': 'h-6 gap-1 rounded-sm px-2 text-xs has-[>svg]:px-2 [&_svg:not([class*=size-])]:size-3.5',
        'sm': 'h-8 gap-1.5 rounded-md px-2.5 has-[>svg]:px-2.5',
        'icon-xs': 'size-6 rounded-sm p-0 has-[>svg]:p-0',
        'icon-sm': 'size-8 p-0 has-[>svg]:p-0',
      },
    },
    defaultVariants: {
      size: 'xs',
    },
  },
)

export type InputGroupButtonVariants = VariantProps<typeof inputGroupButtonVariants>

export interface InputGroupProps extends PrimitiveProps {
  /**
   * Surface style of the whole group. `default` is the bordered field. `underline` is a quiet field: only a bottom rule, no
   * background, no radius and no horizontal padding; while the text control has keyboard focus the rule turns the `ring`
   * colour and doubles to 2px. `soft` is a borderless muted fill. A non-default variant renders `data-variant`.
   */
  variant?: InputGroupVariant
  /**
   * Frosted-glass surface for the whole group: a translucent background with a backdrop blur, a soft edge and an inner top
   * highlight, drawn from the theme tokens `--elf-glass-*`. Use it over imagery or gradients. The group renders `data-glass`;
   * the wrapped input stays transparent. It replaces the `soft` fill and does not apply to `underline`, which has no surface.
   */
  glass?: boolean
  /** Dims the group and marks it disabled. Disable the wrapped input and buttons as well; a disabled input already dims the group. */
  disabled?: boolean
  /** Extra classes, merged with the base classes through `cn()`. */
  class?: HTMLAttributes['class']
}

export interface InputGroupAddonProps extends PrimitiveProps {
  /** Where the addon sits: before or after the control on the same line, or above or below it (for a textarea). */
  align?: InputGroupAddonVariants['align']
  /** Extra classes, merged with the base classes through `cn()`. */
  class?: HTMLAttributes['class']
}

export interface InputGroupButtonProps extends PrimitiveProps {
  /** Compact sizes that fit inside the field. */
  size?: InputGroupButtonVariants['size']
  /** Visual style of the underlying `ElfButton`. */
  variant?: 'default' | 'secondary' | 'outline' | 'ghost' | 'destructive' | 'link'
  /** Button type. */
  type?: 'button' | 'submit' | 'reset'
  /** Disables the button. */
  disabled?: boolean
  /** Extra classes, merged with the base classes through `cn()`. */
  class?: HTMLAttributes['class']
}

export interface InputGroupTextProps extends PrimitiveProps {
  /** Extra classes, merged with the base classes through `cn()`. */
  class?: HTMLAttributes['class']
}
