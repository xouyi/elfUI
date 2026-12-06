<script setup lang="ts">
import type { StepperDescriptionProps } from './index'
import { reactiveOmit } from '@vueuse/core'
import { StepperDescription, useForwardProps } from 'reka-ui'
import { cn } from '../../lib/utils'

const props = withDefaults(defineProps<StepperDescriptionProps>(), { as: 'span' })
const delegatedProps = reactiveOmit(props, 'class')
const forwardedProps = useForwardProps(delegatedProps)
</script>

<template>
  <StepperDescription
    data-slot="stepper-description"
    v-bind="forwardedProps"
    :class="cn('block text-xs text-muted-foreground', props.class)"
  >
    <slot />
  </StepperDescription>
</template>
