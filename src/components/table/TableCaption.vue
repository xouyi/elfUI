<script setup lang="ts">
import type { TableCaptionProps } from './index'
import { cn } from '../../lib/utils'
import { Primitive } from 'reka-ui'

const props = withDefaults(defineProps<TableCaptionProps>(), { as: 'caption' })
</script>

<template>
  <Primitive
    :as="props.as"
    :as-child="props.asChild"
    data-slot="table-caption"
    :class="cn('px-4 py-3 text-left text-sm font-medium text-muted-foreground', props.class)"
  >
    <slot />
  </Primitive>
</template>
