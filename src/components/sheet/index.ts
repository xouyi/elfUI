import type { DialogTriggerProps, DialogTitleProps, DialogDescriptionProps, DialogContentProps, DialogCloseProps, DialogRootProps, PrimitiveProps } from 'reka-ui'
import type { HTMLAttributes } from 'vue'
import type { ElfPortalProps } from '../../composables/use-elf-config'
import type { VariantProps } from 'class-variance-authority'
import { cva } from 'class-variance-authority'

export { default as Sheet } from './Sheet.vue'
export { default as SheetClose } from './SheetClose.vue'
export { default as SheetContent } from './SheetContent.vue'
export { default as SheetDescription } from './SheetDescription.vue'
export { default as SheetFooter } from './SheetFooter.vue'
export { default as SheetHeader } from './SheetHeader.vue'
export { default as SheetTitle } from './SheetTitle.vue'
export { default as SheetTrigger } from './SheetTrigger.vue'

export const sheetVariants = cva(
  'fixed z-50 flex flex-col gap-4 overflow-y-auto bg-popover p-4 text-popover-foreground shadow-lg outline-none sm:p-6',
  {
    variants: {
      side: {
        right: 'inset-y-0 right-0 h-full w-[calc(100%-2.5rem)] border-l data-[state=closed]:animate-[elf-slide-out-right_var(--elf-duration-base)_var(--elf-ease-out)_forwards] data-[state=open]:animate-[elf-slide-in-right_var(--elf-duration-slow)_var(--elf-ease-out)]',
        left: 'inset-y-0 left-0 h-full w-[calc(100%-2.5rem)] border-r data-[state=closed]:animate-[elf-slide-out-left_var(--elf-duration-base)_var(--elf-ease-out)_forwards] data-[state=open]:animate-[elf-slide-in-left_var(--elf-duration-slow)_var(--elf-ease-out)]',
        top: 'inset-x-0 top-0 h-auto w-full rounded-b-lg border-b data-[state=closed]:animate-[elf-slide-out-top_var(--elf-duration-base)_var(--elf-ease-out)_forwards] data-[state=open]:animate-[elf-slide-in-top_var(--elf-duration-slow)_var(--elf-ease-out)]',
        bottom: 'inset-x-0 bottom-0 h-auto w-full rounded-t-lg border-t pb-[max(1rem,env(safe-area-inset-bottom))] data-[state=closed]:animate-[elf-slide-out-bottom_var(--elf-duration-base)_var(--elf-ease-out)_forwards] data-[state=open]:animate-[elf-slide-in-bottom_var(--elf-duration-slow)_var(--elf-ease-out)] sm:pb-[max(1.5rem,env(safe-area-inset-bottom))]',
      },
      size: {
        sm: '',
        default: '',
        lg: '',
        full: '',
      },
    },
    compoundVariants: [
      { side: ['left', 'right'], size: 'sm', class: 'sm:max-w-xs' },
      { side: ['left', 'right'], size: 'default', class: 'sm:max-w-sm' },
      { side: ['left', 'right'], size: 'lg', class: 'sm:max-w-xl' },
      { side: ['left', 'right'], size: 'full', class: 'w-full sm:max-w-none' },
      { side: ['top', 'bottom'], size: 'sm', class: 'max-h-[40dvh]' },
      { side: ['top', 'bottom'], size: 'default', class: 'max-h-[85dvh]' },
      { side: ['top', 'bottom'], size: 'lg', class: 'max-h-[92dvh]' },
      { side: ['top', 'bottom'], size: 'full', class: 'h-dvh max-h-dvh rounded-none' },
    ],
    defaultVariants: {
      side: 'right',
      size: 'default',
    },
  },
)

export type SheetVariants = VariantProps<typeof sheetVariants>

export interface SheetContentExtraProps {
  /** Edge the sheet is anchored to. `bottom` is the mobile pattern: full width with safe-area padding. */
  side?: SheetVariants['side']
  /** Width (left and right) or maximum height (top and bottom). `full` fills the viewport. */
  size?: SheetVariants['size']
  /** Render the built-in close button in the top-right corner. */
  showCloseButton?: boolean
  /**
   * Frosted-glass surface: a translucent background with a backdrop blur, a soft edge and an inner top highlight, drawn
   * from the theme tokens `--elf-glass-*`. It falls back to the opaque surface when `backdrop-filter` is unsupported,
   * under `prefers-reduced-transparency: reduce` and in forced-colors mode. The element renders `data-glass`.
   */
  glass?: boolean
  /** Extra classes, merged with the base classes through `cn()`. */
  class?: HTMLAttributes['class']
}

export type SheetProps = DialogRootProps

export type SheetCloseProps = DialogCloseProps

export type SheetContentProps = DialogContentProps & ElfPortalProps & SheetContentExtraProps

export interface SheetDescriptionProps extends DialogDescriptionProps {
  /** Extra classes, merged with the base classes through `cn()`. */
  class?: HTMLAttributes['class']
}

export interface SheetFooterProps extends PrimitiveProps {
  /** Extra classes, merged with the base classes through `cn()`. */
  class?: HTMLAttributes['class']
}

export interface SheetHeaderProps extends PrimitiveProps {
  /** Extra classes, merged with the base classes through `cn()`. */
  class?: HTMLAttributes['class']
}

export interface SheetTitleProps extends DialogTitleProps {
  /** Extra classes, merged with the base classes through `cn()`. */
  class?: HTMLAttributes['class']
}

export type SheetTriggerProps = DialogTriggerProps
