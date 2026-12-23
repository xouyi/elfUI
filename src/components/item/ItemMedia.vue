<script setup lang="ts">
import type { ItemMediaProps } from './index'
import { Primitive } from 'reka-ui'
import { cn } from '../../lib/utils'
import { itemMediaVariants } from './index'

const props = withDefaults(defineProps<ItemMediaProps>(), {
  as: 'div',
  variant: 'default',
})
</script>

<template>
  <Primitive
    data-slot="item-media"
    :data-variant="props.variant"
    :as="props.as"
    :as-child="props.asChild"
    :class="cn(itemMediaVariants({ variant: props.variant }), props.class)"
  >
    <slot />
  </Primitive>
</template>
