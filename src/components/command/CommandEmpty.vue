<script setup lang="ts">
import type { CommandEmptyProps } from './index'
import { computed } from 'vue'
import { useElfLocale } from '../../composables/use-elf-locale'
import { cn } from '../../lib/utils'
import { useCommandContext } from './context'

const props = defineProps<CommandEmptyProps>()
const { t } = useElfLocale()
const command = useCommandContext()
const show = computed(() => !command || command.visibleCount.value === 0)
</script>

<template>
  <div
    v-if="show"
    data-slot="command-empty"
    role="presentation"
    :class="cn('py-6 text-center text-sm text-muted-foreground', props.class)"
  >
    <slot>{{ t('commandEmpty') }}</slot>
  </div>
</template>
