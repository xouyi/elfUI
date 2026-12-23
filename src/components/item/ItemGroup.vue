<script setup lang="ts">
import type { ItemGroupProps } from './index'
import { Primitive } from 'reka-ui'
import { provide } from 'vue'
import { cn } from '../../lib/utils'
import { itemGroupKey } from './index'

const props = withDefaults(defineProps<ItemGroupProps>(), {
  as: 'div',
})
provide(itemGroupKey, true)
</script>

<template>
  <Primitive
    data-slot="item-group"
    role="list"
    :as="props.as"
    :as-child="props.asChild"
    :class="cn('group/item-group flex w-full min-w-0 flex-col', props.class)"
  >
    <slot />
  </Primitive>
</template>
