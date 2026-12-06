<script setup lang="ts">
import type { CardProps } from './index'
import { glassClasses } from '../../lib/glass'
import { cn } from '../../lib/utils'

const props = defineProps<CardProps>()
</script>

<template>
  <div
    data-slot="card"
    :data-glass="props.glass ? '' : undefined"
    :class="cn('flex flex-col gap-6 rounded-xl border bg-card py-6 text-card-foreground shadow-sm', props.glass && glassClasses, props.class)"
  >
    <slot />
  </div>
</template>
