<script setup lang="ts">
import type { TooltipProps } from './index'
import type { TooltipRootEmits } from 'reka-ui'
import { TooltipProvider, TooltipRoot, useForwardPropsEmits } from 'reka-ui'
import { inject } from 'vue'
import { useElfConfig } from '../../composables/use-elf-config'
import { tooltipProviderKey } from './context'

const props = defineProps<TooltipProps>()
const emits = defineEmits<TooltipRootEmits>()

const forwarded = useForwardPropsEmits(props, emits)
// Without an ElfTooltipProvider above, the tooltip creates its own so it works standalone.
const { tooltipDelay } = useElfConfig()
const hasProvider = inject(tooltipProviderKey, null) !== null
</script>

<template>
  <TooltipRoot
    v-if="hasProvider"
    v-slot="slotProps"
    data-slot="tooltip"
    v-bind="forwarded"
  >
    <slot v-bind="slotProps" />
  </TooltipRoot>
  <TooltipProvider v-else :delay-duration="tooltipDelay">
    <TooltipRoot
      v-slot="slotProps"
      data-slot="tooltip"
      v-bind="forwarded"
    >
      <slot v-bind="slotProps" />
    </TooltipRoot>
  </TooltipProvider>
</template>
