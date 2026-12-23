<script setup lang="ts">
import type { CardProps } from './index'
import { glassClasses } from '../../lib/glass'
import { cn } from '../../lib/utils'
import { Primitive } from 'reka-ui'

const props = withDefaults(defineProps<CardProps>(), { as: 'div' })
</script>

<template>
  <Primitive
    :as="props.as"
    :as-child="props.asChild"
    data-slot="card"
    data-elf-corner="lg"
    :data-glass="props.glass ? '' : undefined"
    :class="cn('flex min-w-0 flex-col gap-6 rounded-xl border bg-card py-6 text-card-foreground wrap-break-word shadow-sm', props.glass && glassClasses, props.class)"
  >
    <slot />
  </Primitive>
</template>
