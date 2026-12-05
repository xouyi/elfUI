<script setup lang="ts">
import type { NumberFieldInputProps } from './index'
import { reactiveOmit } from '@vueuse/core'
import { NumberFieldInput, useForwardProps } from 'reka-ui'
import { cn } from '../../lib/utils'

const props = defineProps<NumberFieldInputProps>()
const forwarded = useForwardProps(reactiveOmit(props, 'class'))
</script>

<template>
  <NumberFieldInput
    data-slot="number-field-input"
    v-bind="forwarded"
    :class="cn('h-full min-w-0 flex-1 border-0 bg-transparent px-3 py-1 text-center tabular-nums outline-none selection:bg-primary selection:text-primary-foreground placeholder:text-muted-foreground disabled:cursor-not-allowed', props.class)"
  />
</template>
