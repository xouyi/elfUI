<script setup lang="ts">
import type { CardContentProps } from './index'
import { cn } from '../../lib/utils'
import { Primitive } from 'reka-ui'

const props = withDefaults(defineProps<CardContentProps>(), { as: 'div' })
</script>

<template>
  <Primitive
    :as="props.as"
    :as-child="props.asChild"
    data-slot="card-content"
    :class="cn('px-6', props.class)"
  >
    <slot />
  </Primitive>
</template>
