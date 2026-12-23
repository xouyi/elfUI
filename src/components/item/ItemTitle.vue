<script setup lang="ts">
import type { ItemTitleProps } from './index'
import { Primitive } from 'reka-ui'
import { cn } from '../../lib/utils'

const props = withDefaults(defineProps<ItemTitleProps>(), {
  as: 'div',
})
</script>

<template>
  <Primitive
    data-slot="item-title"
    :as="props.as"
    :as-child="props.asChild"
    :class="cn('flex w-fit max-w-full items-center gap-2 text-sm leading-snug font-medium wrap-anywhere underline-offset-4 group-[:is(a,button)]/item:underline group-[:is(a,button)]/item:decoration-1 group-[:is(a,button)]/item:group-hover/item:decoration-2', props.class)"
  >
    <slot />
  </Primitive>
</template>
