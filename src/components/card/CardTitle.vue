<script setup lang="ts">
import type { CardTitleProps } from './index'
import { cn } from '../../lib/utils'
import { Primitive } from 'reka-ui'

const props = withDefaults(defineProps<CardTitleProps>(), { as: 'h3' })
</script>

<template>
  <Primitive
    :as="props.as"
    :as-child="props.asChild"
    data-slot="card-title"
    :class="cn('leading-none font-semibold', props.class)"
  >
    <slot />
  </Primitive>
</template>
