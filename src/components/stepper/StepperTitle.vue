<script setup lang="ts">
import type { StepperTitleProps } from './index'
import { reactiveOmit } from '@vueuse/core'
import { StepperTitle, useForwardProps } from 'reka-ui'
import { cn } from '../../lib/utils'

const props = withDefaults(defineProps<StepperTitleProps>(), { as: 'span' })
const delegatedProps = reactiveOmit(props, 'class')
const forwardedProps = useForwardProps(delegatedProps)
</script>

<template>
  <StepperTitle
    data-slot="stepper-title"
    v-bind="forwardedProps"
    :class="cn('block text-sm leading-tight font-medium text-foreground', props.class)"
  >
    <slot />
  </StepperTitle>
</template>
