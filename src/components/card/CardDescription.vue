<script setup lang="ts">
import type { CardDescriptionProps } from './index'
import { cn } from '../../lib/utils'

const props = defineProps<CardDescriptionProps>()
</script>

<template>
  <p
    data-slot="card-description"
    :class="cn('text-sm text-muted-foreground', props.class)"
  >
    <slot />
  </p>
</template>
