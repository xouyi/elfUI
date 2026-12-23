<script setup lang="ts">
import type { ItemSeparatorProps } from './index'
import { reactiveOmit } from '@vueuse/core'
import { cn } from '../../lib/utils'
import { Separator } from '../separator'

const props = withDefaults(defineProps<ItemSeparatorProps>(), {
  orientation: 'horizontal',
  decorative: true,
})
const delegatedProps = reactiveOmit(props, 'class')
</script>

<template>
  <Separator v-bind="delegatedProps" data-slot="item-separator" :class="cn(props.class)" />
</template>
