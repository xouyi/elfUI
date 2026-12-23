<script setup lang="ts">
import type { ButtonGroupSeparatorProps } from './index'
import { reactiveOmit } from '@vueuse/core'
import { cn } from '../../lib/utils'
import { Separator } from '../separator'

const props = withDefaults(defineProps<ButtonGroupSeparatorProps>(), {
  orientation: 'vertical',
  decorative: true,
})
const delegatedProps = reactiveOmit(props, 'class')
</script>

<template>
  <Separator
    v-bind="delegatedProps"
    data-slot="button-group-separator"
    :class="cn('relative self-stretch bg-input data-[orientation=vertical]:h-auto', props.class)"
  />
</template>
