<script setup lang="ts">
import type { ItemProps } from './index'
import { Primitive } from 'reka-ui'
import { inject, provide } from 'vue'
import { cn } from '../../lib/utils'
import { itemGroupKey, itemVariants } from './index'

defineOptions({ inheritAttrs: false })

const props = withDefaults(defineProps<ItemProps>(), {
  as: 'div',
  variant: 'default',
  size: 'default',
})

// A link or button keeps its own role, so the list item is a wrapper around it.
const listed = inject(itemGroupKey, false)
provide(itemGroupKey, false)
</script>

<template>
  <component :is="listed ? 'div' : Primitive" v-bind="listed ? { 'role': 'listitem', 'data-slot': 'item-listitem', 'class': 'flex w-full min-w-0' } : { asChild: true }">
    <Primitive
      v-bind="$attrs"
      data-slot="item"
      data-elf-corner="flat"
      :data-variant="props.variant"
      :data-size="props.size"
      :as="props.as"
      :as-child="props.asChild"
      :class="cn(itemVariants({ variant: props.variant, size: props.size }), props.class)"
    >
      <slot />
    </Primitive>
  </component>
</template>
