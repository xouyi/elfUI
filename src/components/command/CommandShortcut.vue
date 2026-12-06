<script setup lang="ts">
import type { CommandShortcutProps } from './index'
import { cn } from '../../lib/utils'

const props = defineProps<CommandShortcutProps>()
</script>

<template>
  <span data-slot="command-shortcut" :class="cn('ml-auto text-xs tracking-widest text-muted-foreground', props.class)">
    <slot />
  </span>
</template>
