<script setup lang="ts">
import type { ComboboxGroupProps } from 'reka-ui'
import type { HTMLAttributes } from 'vue'
import { reactiveOmit } from '@vueuse/core'
import { ComboboxGroup, useForwardProps } from 'reka-ui'
import { cn } from '../../lib/utils'

const props = defineProps<ComboboxGroupProps & {
  /** Extra classes, merged with the base classes through `cn()`. */
  class?: HTMLAttributes['class']
}>()
const delegatedProps = reactiveOmit(props, 'class')
const forwardedProps = useForwardProps(delegatedProps)
</script>

<template>
  <ComboboxGroup data-slot="combobox-group" v-bind="forwardedProps" :class="cn(props.class)">
    <slot />
  </ComboboxGroup>
</template>
