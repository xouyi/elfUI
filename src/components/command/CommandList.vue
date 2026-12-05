<script setup lang="ts">
import type { HTMLAttributes } from 'vue'
import { ListboxContent } from 'reka-ui'
import { useElfLocale } from '../../composables/use-elf-locale'
import { cn } from '../../lib/utils'
import { useCommandContext } from './context'

const props = defineProps<{
  /** Accessible name of the list. Defaults to the locale message `search`. */
  label?: string
  /** Extra classes, merged with the base classes through `cn()`. */
  class?: HTMLAttributes['class']
}>()
const { t } = useElfLocale()
const command = useCommandContext()
</script>

<template>
  <ListboxContent
    data-slot="command-list"
    :id="command?.listId"
    :aria-label="props.label ?? t('search')"
    :class="cn('max-h-80 scroll-py-1 overflow-x-hidden overflow-y-auto p-1', props.class)"
  >
    <slot />
  </ListboxContent>
</template>
