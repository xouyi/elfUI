<script setup lang="ts">
import type { ItemActionsProps } from './index'
import { Primitive } from 'reka-ui'
import { cn } from '../../lib/utils'

const props = withDefaults(defineProps<ItemActionsProps>(), {
  as: 'div',
})
</script>

<template>
  <Primitive
    data-slot="item-actions"
    :as="props.as"
    :as-child="props.asChild"
    :class="cn('flex items-center gap-2', props.class)"
  >
    <slot />
  </Primitive>
</template>
