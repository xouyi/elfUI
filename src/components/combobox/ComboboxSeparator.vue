<script setup lang="ts">
import type { ComboboxSeparatorProps } from './index'
import { reactiveOmit } from '@vueuse/core'
import { ComboboxSeparator, useForwardProps } from 'reka-ui'
import { cn } from '../../lib/utils'

const props = defineProps<ComboboxSeparatorProps>()
const delegatedProps = reactiveOmit(props, 'class')
const forwardedProps = useForwardProps(delegatedProps)
</script>

<template>
  <ComboboxSeparator
    data-slot="combobox-separator"
    v-bind="forwardedProps"
    :class="cn('-mx-1 my-1 h-px bg-border', props.class)"
  />
</template>
