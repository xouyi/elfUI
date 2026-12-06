import type { StepperTriggerProps as RekaStepperTriggerProps, StepperTitleProps as RekaStepperTitleProps, StepperSeparatorProps as RekaStepperSeparatorProps, StepperItemProps as RekaStepperItemProps, StepperIndicatorProps as RekaStepperIndicatorProps, StepperDescriptionProps as RekaStepperDescriptionProps } from 'reka-ui'
import type { HTMLAttributes } from 'vue'

export type { StepperRootProps as StepperProps } from 'reka-ui'
export { default as Stepper } from './Stepper.vue'
export { default as StepperDescription } from './StepperDescription.vue'
export { default as StepperIndicator } from './StepperIndicator.vue'
export { default as StepperItem } from './StepperItem.vue'
export { default as StepperSeparator } from './StepperSeparator.vue'
export { default as StepperTitle } from './StepperTitle.vue'
export { default as StepperTrigger } from './StepperTrigger.vue'

export interface StepperDescriptionProps extends RekaStepperDescriptionProps {
  /** Extra classes, merged with the base classes through `cn()`. */
  class?: HTMLAttributes['class']
}

export interface StepperIndicatorProps extends RekaStepperIndicatorProps {
  /** Extra classes, merged with the base classes through `cn()`. */
  class?: HTMLAttributes['class']
}

export interface StepperItemProps extends RekaStepperItemProps {
  /** Extra classes, merged with the base classes through `cn()`. */
  class?: HTMLAttributes['class']
}

export interface StepperSeparatorProps extends RekaStepperSeparatorProps {
  /** Extra classes, merged with the base classes through `cn()`. */
  class?: HTMLAttributes['class']
}

export interface StepperTitleProps extends RekaStepperTitleProps {
  /** Extra classes, merged with the base classes through `cn()`. */
  class?: HTMLAttributes['class']
}

export interface StepperTriggerProps extends RekaStepperTriggerProps {
  /** Extra classes, merged with the base classes through `cn()`. */
  class?: HTMLAttributes['class']
}
