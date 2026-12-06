<script setup lang="ts">
import type { CommandSeparatorProps } from './index'
import { computed } from 'vue'
import { cn } from '../../lib/utils'
import { useCommandContext } from './context'

const props = defineProps<CommandSeparatorProps>()
const command = useCommandContext()
// Separators only make sense in the full list: they hide while the user searches.
const show = computed(() => !command || !command.shouldFilter.value || !command.search.value)
</script>

<template>
  <div v-if="show" data-slot="command-separator" aria-hidden="true" :class="cn('-mx-1 my-1 h-px bg-border', props.class)" />
</template>
