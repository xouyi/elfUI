import type { VariantProps } from 'class-variance-authority'
import type { HTMLAttributes } from 'vue'
import { cva } from 'class-variance-authority'

export { default as UnitInput } from './UnitInput.vue'

/** Height of the number field. Fingers get 44px on coarse pointers whatever the size. */
export const unitInputVariants = cva('pointer-coarse:h-11', {
  variants: {
    size: {
      sm: 'h-8',
      default: '',
      lg: 'h-10',
    },
  },
  defaultVariants: {
    size: 'default',
  },
})

export type UnitInputVariants = VariantProps<typeof unitInputVariants>

/** A unit the value can be shown in. The value is stored in the base unit: `shown = value * factor + offset`. */
export interface UnitInputUnit {
  /** Stable identifier, used by `v-model:unit` ("mm"). */
  value: string
  /** Text shown in the unit menu, read in the accessible name and in the value text ("Millimetres"). */
  label: string
  /** How many of this unit make one base unit (a base of millimetres has a factor of 0.0393701 for inches). Must be greater than 0. */
  factor: number
  /** Added after the multiplication, for scales that do not start at the same zero (degrees Fahrenheit: factor 1.8, offset 32 from a Celsius base). */
  offset?: number
}

export interface UnitInputProps {
  /** The units to choose from. The first one is shown until `v-model:unit` or `defaultUnit` says otherwise. */
  units: UnitInputUnit[]
  /** Accessible name of the field ("Length"). The current unit is appended to it. */
  label: string
  /** Initial unit when uncontrolled. Defaults to the first unit. */
  defaultUnit?: string
  /** Most fraction digits shown and kept when you type. The base value is not rounded when only the unit changes. */
  precision?: number
  /** Smallest allowed value, in the base unit. */
  min?: number
  /** Largest allowed value, in the base unit. */
  max?: number
  /** Step of the arrow keys and the buttons, in the shown unit. */
  step?: number
  /** Disables the field and the unit menu. */
  disabled?: boolean
  /** Height of the field. */
  size?: UnitInputVariants['size']
  /** Extra classes, merged with the base classes through `cn()`. */
  class?: HTMLAttributes['class']
}
