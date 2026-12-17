import type { VariantProps } from 'class-variance-authority'
import type { HTMLAttributes } from 'vue'
import { cva } from 'class-variance-authority'

export { default as Tally } from './Tally.vue'

/** Target sizes are set as CSS variables on the root: `--tally-size` (button side), `--tally-input` (value width) and `--tally-text`. */
export const tallyVariants = cva(
  'inline-flex max-w-full flex-col gap-2',
  {
    variants: {
      size: {
        sm: '[--tally-size:2.75rem] [--tally-input:3.5rem] [--tally-text:1.25rem]',
        default: '[--tally-size:3.5rem] [--tally-input:4.5rem] [--tally-text:1.75rem]',
        lg: '[--tally-size:4rem] [--tally-input:5.5rem] [--tally-text:2.25rem]',
      },
    },
    defaultVariants: {
      size: 'default',
    },
  },
)

export type TallyVariants = VariantProps<typeof tallyVariants>

export interface TallyProps {
  /** The count. Use with `v-model`. */
  modelValue?: number
  /** Starting count when `v-model` is not used. */
  defaultValue?: number
  /** Lowest count. A tally does not go below it. */
  min?: number
  /** Highest count. Without it `End` does nothing. */
  max?: number
  /** Amount added or removed by a press or an arrow key. `PageUp` and `PageDown` move ten steps. */
  step?: number
  /** Visible name of the counter ("Pallets counted"). It also names the spinbutton. */
  label?: string
  /** Vibrate briefly on every change on devices that support `navigator.vibrate`. */
  haptics?: boolean
  /** How many changes the undo button can take back. `0` hides the undo button. Changes made less than 150 ms apart (holding a button) count as one. */
  history?: number
  /** Target size: 44px, 56px or 64px buttons. */
  size?: TallyVariants['size']
  /** Disables the counter and the undo button. */
  disabled?: boolean
  /** Accessible name of the undo button. Defaults to the locale text `tallyUndo`. */
  undoLabel?: string
  /** Extra classes, merged with the base classes through `cn()`. */
  class?: HTMLAttributes['class']
}
