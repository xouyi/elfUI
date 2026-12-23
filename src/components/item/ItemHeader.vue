<script setup lang="ts">
import type { ItemHeaderProps } from './index'
import { Primitive } from 'reka-ui'
import { cn } from '../../lib/utils'

const props = withDefaults(defineProps<ItemHeaderProps>(), {
  as: 'div',
})
</script>

<template>
  <Primitive
    data-slot="item-header"
    :as="props.as"
    :as-child="props.asChild"
    :class="cn('flex basis-full items-center justify-between gap-2', props.class)"
  >
    <slot />
  </Primitive>
</template>
