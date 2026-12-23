<script setup lang="ts">
import type { ItemContentProps } from './index'
import { Primitive } from 'reka-ui'
import { cn } from '../../lib/utils'

const props = withDefaults(defineProps<ItemContentProps>(), {
  as: 'div',
})
</script>

<template>
  <Primitive
    data-slot="item-content"
    :as="props.as"
    :as-child="props.asChild"
    :class="cn('flex min-w-32 flex-1 flex-col gap-1 [&+[data-slot=item-content]]:min-w-0 [&+[data-slot=item-content]]:flex-none', props.class)"
  >
    <slot />
  </Primitive>
</template>
