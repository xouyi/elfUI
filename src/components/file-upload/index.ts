import type { HTMLAttributes } from 'vue'

export { default as FileUpload } from './FileUpload.vue'
export { fileKey, formatFileSize, matchesAccept } from './file-upload'
export type { FileRejection, FileRejectionReason } from './file-upload'

export interface FileUploadProps {
  /** The selected files, bound with `v-model`. */
  modelValue?: File[]
  /** `dropzone` shows a drop area with a browse button; `button` shows only a button. */
  variant?: 'dropzone' | 'button'
  /** Accepted types, like the native attribute: `image/*`, `.pdf,.docx`, `image/png`. Files that do not match are rejected. */
  accept?: string
  /** Allow more than one file. Without it a new selection replaces the current file. */
  multiple?: boolean
  /** Largest allowed file size in bytes. Larger files are rejected with a message. */
  maxSize?: number
  /** Largest allowed number of files in total. Further files are rejected with a message. */
  maxFiles?: number
  /** Hint for mobile browsers to open the camera (`user` or `environment`) instead of the file picker. */
  capture?: 'user' | 'environment'
  /** Disables the control and ignores drops. */
  disabled?: boolean
  /** Name of the native file input, for forms submitted without JavaScript. */
  name?: string
  /** Upload progress per file in percent (0 to 100): a function, or a record keyed by file name. Shows a progress bar on the row. Uploading is up to you. */
  progress?: Record<string, number> | ((file: File) => number | undefined)
  /** Show an image thumbnail for image files. */
  preview?: boolean
  /** Accessible name of the file picker. Defaults to the visible text of the control. */
  label?: string
  /** Text of the drop prompt. Defaults to the locale message `dropFiles`. */
  dropLabel?: string
  /** Text of the browse button in the dropzone. Defaults to the locale message `browseFiles`. */
  browseLabel?: string
  /** Text of the button variant. Defaults to the locale message `chooseFiles`. */
  chooseLabel?: string
  /**
   * Frosted-glass surface for the dropzone and the button: a translucent background with a backdrop blur, a soft edge and an
   * inner top highlight, drawn from the theme tokens `--elf-glass-*`. Use it over imagery or gradients. It falls back to the opaque
   * surface when `backdrop-filter` is unsupported, under `prefers-reduced-transparency: reduce` and in forced-colors mode. The
   * element renders `data-glass`.
   */
  glass?: boolean
  /** Extra classes for the root, merged with the base classes through `cn()`. */
  class?: HTMLAttributes['class']
  /** Extra classes for the dropzone surface. */
  dropzoneClass?: HTMLAttributes['class']
}
