<script setup lang="ts">
import type { CardFooterProps } from './index'
import { cn } from '../../lib/utils'
import { Primitive } from 'reka-ui'

const props = withDefaults(defineProps<CardFooterProps>(), { as: 'div' })
</script>

<template>
  <Primitive
    :as="props.as"
    :as-child="props.asChild"
    data-slot="card-footer"
    :class="cn('flex items-center px-6 [.border-t]:pt-6', props.class)"
  >
    <slot />
  </Primitive>
</template>
