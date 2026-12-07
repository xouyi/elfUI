import type { HTMLAttributes } from 'vue'

export { default as ImageCompare } from './ImageCompare.vue'

export type ImageCompareOrientation = 'horizontal' | 'vertical'

export interface ImageCompareProps {
  /** Image shown on the start side (left, or top when vertical). Replace it with the `before` slot, for example an inline SVG. */
  before?: string
  /** Image shown on the end side (right, or bottom when vertical). Replace it with the `after` slot. */
  after?: string
  /** Text alternative of the `before` image. */
  beforeAlt?: string
  /** Text alternative of the `after` image. */
  afterAlt?: string
  /** Position of the divider in percent (0 shows only `after`, 100 only `before`). Use with `v-model`. */
  modelValue?: number
  /** Starting position when uncontrolled. */
  defaultValue?: number
  /** `horizontal` drags the divider left and right; `vertical` drags it up and down. */
  orientation?: ImageCompareOrientation
  /** Width over height of the frame. Both images fill it with `object-fit: cover`. */
  ratio?: number
  /** Keyboard step in percent (arrow keys). Page Up and Page Down move ten steps. */
  step?: number
  /** Accessible name of the divider. Defaults to the locale text "Comparison divider". */
  label?: string
  /** Corner label of the `before` side. Defaults to the locale text "Before". */
  beforeLabel?: string
  /** Corner label of the `after` side. Defaults to the locale text "After". */
  afterLabel?: string
  /** Hide the corner labels (they stay available to screen readers through the divider's value text). */
  hideLabels?: boolean
  /** Extra classes for the frame. */
  class?: HTMLAttributes['class']
}
