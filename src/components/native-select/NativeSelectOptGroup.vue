<script setup lang="ts">
import type { NativeSelectOptGroupProps } from './index'
import { cn } from '../../lib/utils'

const props = defineProps<NativeSelectOptGroupProps>()
</script>

<template>
  <optgroup data-slot="native-select-optgroup" :class="cn('bg-popover text-popover-foreground', props.class)">
    <slot />
  </optgroup>
</template>
