import type { DialogTriggerProps as RekaDialogTriggerProps, DialogTitleProps as RekaDialogTitleProps, DialogOverlayProps as RekaDialogOverlayProps, DialogDescriptionProps as RekaDialogDescriptionProps, DialogContentProps as RekaDialogContentProps, DialogCloseProps as RekaDialogCloseProps, DialogRootProps, PrimitiveProps } from 'reka-ui'
import type { HTMLAttributes } from 'vue'
import type { ElfPortalProps } from '../../composables/use-elf-config'

export { default as Dialog } from './Dialog.vue'
export { default as DialogClose } from './DialogClose.vue'
export { default as DialogContent } from './DialogContent.vue'
export { default as DialogDescription } from './DialogDescription.vue'
export { default as DialogFooter } from './DialogFooter.vue'
export { default as DialogHeader } from './DialogHeader.vue'
export { default as DialogOverlay } from './DialogOverlay.vue'
export { default as DialogTitle } from './DialogTitle.vue'
export { default as DialogTrigger } from './DialogTrigger.vue'

/** Backdrop classes, shared by the dialog, alert dialog and sheet overlays. */
export const dialogOverlayClass = 'fixed inset-0 z-50 bg-[var(--elf-overlay,rgb(0_0_0/0.8))] data-[state=closed]:animate-[elf-fade-out_var(--elf-duration-base)_var(--elf-ease-out)_forwards] data-[state=open]:animate-[elf-fade-in_var(--elf-duration-slow)_var(--elf-ease-out)]'

/** Centered modal surface classes, shared by the dialog and alert dialog content. */
export const dialogContentClass = 'fixed top-1/2 left-1/2 z-50 grid max-h-[calc(100dvh-2rem)] w-full max-w-[calc(100%-2rem)] -translate-x-1/2 -translate-y-1/2 gap-4 overflow-y-auto rounded-lg border bg-popover p-4 text-popover-foreground wrap-break-word shadow-lg outline-none data-[state=closed]:animate-[elf-zoom-out_var(--elf-duration-base)_var(--elf-ease-out)_forwards] data-[state=open]:animate-[elf-zoom-in_var(--elf-duration-slow)_var(--elf-ease-out)] sm:max-w-lg sm:p-6'

export type DialogProps = DialogRootProps

export type DialogCloseProps = RekaDialogCloseProps

export interface DialogContentProps extends RekaDialogContentProps, ElfPortalProps {
  /** Extra classes, merged with the base classes through `cn()`. */
  class?: HTMLAttributes['class']
  /** Render the built-in close button in the top-right corner. */
  showCloseButton?: boolean
  /**
   * Frosted-glass surface: a translucent background with a backdrop blur, a soft edge and an inner top highlight, drawn
   * from the theme tokens `--elf-glass-*`. It falls back to the opaque surface when `backdrop-filter` is unsupported,
   * under `prefers-reduced-transparency: reduce` and in forced-colors mode. The element renders `data-glass`.
   */
  glass?: boolean
}

export interface DialogDescriptionProps extends RekaDialogDescriptionProps {
  /** Extra classes, merged with the base classes through `cn()`. */
  class?: HTMLAttributes['class']
}

export interface DialogFooterProps {
  /** Element or component to render instead of the default `div`. */
  as?: PrimitiveProps['as']
  /** Extra classes, merged with the base classes through `cn()`. */
  class?: HTMLAttributes['class']
  /** Render a close button (named by the locale) after the slot content. */
  showCloseButton?: boolean
}

export interface DialogHeaderProps extends PrimitiveProps {
  /** Extra classes, merged with the base classes through `cn()`. */
  class?: HTMLAttributes['class']
}

export interface DialogOverlayProps extends RekaDialogOverlayProps {
  /** Extra classes, merged with the base classes through `cn()`. */
  class?: HTMLAttributes['class']
}

export interface DialogTitleProps extends RekaDialogTitleProps {
  /** Extra classes, merged with the base classes through `cn()`. */
  class?: HTMLAttributes['class']
}

export type DialogTriggerProps = RekaDialogTriggerProps
