<script setup lang="ts">
import type { SheetHeaderProps } from './index'
import { cn } from '../../lib/utils'
import { Primitive } from 'reka-ui'

const props = withDefaults(defineProps<SheetHeaderProps>(), { as: 'div' })
</script>

<template>
  <Primitive
    :as="props.as"
    :as-child="props.asChild"
    data-slot="sheet-header"
    :class="cn('flex flex-col gap-1.5 pr-8 text-left', props.class)"
  >
    <slot />
  </Primitive>
</template>
