<script setup lang="ts">
import type { ComboboxGroupProps } from './index'
import { reactiveOmit } from '@vueuse/core'
import { ComboboxGroup, useForwardProps } from 'reka-ui'
import { cn } from '../../lib/utils'

const props = defineProps<ComboboxGroupProps>()
const delegatedProps = reactiveOmit(props, 'class')
const forwardedProps = useForwardProps(delegatedProps)
</script>

<template>
  <ComboboxGroup data-slot="combobox-group" v-bind="forwardedProps" :class="cn(props.class)">
    <slot />
  </ComboboxGroup>
</template>
