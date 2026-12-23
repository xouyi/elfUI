<script setup lang="ts">
import type { BadgeProps } from './index'
import { reactiveOmit } from '@vueuse/core'
import { Primitive } from 'reka-ui'
import { cn } from '../../lib/utils'
import { badgeVariants } from './index'

const props = withDefaults(defineProps<BadgeProps>(), {
  as: 'span',
  variant: 'default',
  glass: false,
})
const delegatedProps = reactiveOmit(props, 'class', 'variant', 'glass')
</script>

<template>
  <Primitive
    data-slot="badge"
    data-elf-corner="sm"
    :data-variant="props.variant"
    :data-glass="props.glass ? '' : undefined"
    :class="cn(badgeVariants({ variant: props.variant, glass: props.glass }), props.class)"
    v-bind="delegatedProps"
  >
    <slot />
  </Primitive>
</template>
