<script setup lang="ts">
import type { ComboboxItemIndicatorProps } from './index'
import { Check } from '@lucide/vue'
import { reactiveOmit } from '@vueuse/core'
import { ComboboxItemIndicator, useForwardProps } from 'reka-ui'
import { cn } from '../../lib/utils'

const props = defineProps<ComboboxItemIndicatorProps>()
const delegatedProps = reactiveOmit(props, 'class')
const forwardedProps = useForwardProps(delegatedProps)
</script>

<template>
  <ComboboxItemIndicator
    data-slot="combobox-item-indicator"
    v-bind="forwardedProps"
    :class="cn('absolute right-2 flex size-4 items-center justify-center', props.class)"
  >
    <slot>
      <Check class="size-4" />
    </slot>
  </ComboboxItemIndicator>
</template>
