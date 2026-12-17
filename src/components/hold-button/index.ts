import type { HTMLAttributes } from 'vue'
import type { ButtonVariants } from '../button'

export { default as HoldButton } from './HoldButton.vue'

export interface HoldButtonProps {
  /** How long the button must be held, in milliseconds. */
  duration?: number
  /** Text of the button at rest. The default slot replaces it. */
  label?: string
  /** Text while the button is held. Defaults to `label`. */
  holdingLabel?: string
  /**
   * Text shown for 3 seconds after a quick press, which arms the button: a second press in that time confirms. This is the
   * way for people who cannot hold a button. Defaults to the locale text `holdButtonConfirm`.
   */
  confirmLabel?: string
  /** Visual style, as on `ElfButton`. */
  variant?: ButtonVariants['variant']
  /** Height and padding, as on `ElfButton`. */
  size?: ButtonVariants['size']
  /** Disables the button. */
  disabled?: boolean
  /** Extra classes, merged with the base classes through `cn()`. */
  class?: HTMLAttributes['class']
}
