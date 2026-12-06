<script setup lang="ts">
import type { StepperItemProps } from './index'
import { reactiveOmit } from '@vueuse/core'
import { StepperItem, useForwardProps } from 'reka-ui'
import { cn } from '../../lib/utils'

const props = defineProps<StepperItemProps>()
const delegatedProps = reactiveOmit(props, 'class')
const forwardedProps = useForwardProps(delegatedProps)
</script>

<template>
  <StepperItem
    v-slot="slotProps"
    data-slot="stepper-item"
    v-bind="forwardedProps"
    :class="cn('group/step flex min-w-0 gap-2 data-[orientation=horizontal]:flex-1 data-[orientation=horizontal]:items-center data-[orientation=horizontal]:last:flex-none data-[orientation=vertical]:flex-col', props.class)"
  >
    <slot v-bind="slotProps" />
  </StepperItem>
</template>
