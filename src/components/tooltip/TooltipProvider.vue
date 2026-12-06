<script setup lang="ts">
import type { TooltipProviderProps } from './index'
import { TooltipProvider, useForwardProps } from 'reka-ui'
import { computed, provide } from 'vue'
import { useElfConfig } from '../../composables/use-elf-config'
import { tooltipProviderKey } from './context'

const props = defineProps<TooltipProviderProps>()
const { tooltipDelay } = useElfConfig()
// An explicit `delayDuration` wins; otherwise the `tooltipDelay` of ElfConfigProvider (400 ms by default).
const forwarded = useForwardProps(computed(() => ({ ...props, delayDuration: props.delayDuration ?? tooltipDelay.value })))

provide(tooltipProviderKey, true)
</script>

<template>
  <TooltipProvider v-bind="forwarded">
    <slot />
  </TooltipProvider>
</template>
