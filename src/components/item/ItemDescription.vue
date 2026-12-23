<script setup lang="ts">
import type { ItemDescriptionProps } from './index'
import { Primitive } from 'reka-ui'
import { cn } from '../../lib/utils'

const props = withDefaults(defineProps<ItemDescriptionProps>(), {
  as: 'p',
})
</script>

<template>
  <Primitive
    data-slot="item-description"
    :as="props.as"
    :as-child="props.asChild"
    :class="cn('line-clamp-2 text-sm leading-normal font-normal text-muted-foreground wrap-anywhere [&>a]:underline [&>a]:underline-offset-4 [&>a:hover]:text-foreground', props.class)"
  >
    <slot />
  </Primitive>
</template>
