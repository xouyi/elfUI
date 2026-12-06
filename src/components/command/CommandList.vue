<script setup lang="ts">
import type { CommandListProps } from './index'
import { ListboxContent } from 'reka-ui'
import { useElfLocale } from '../../composables/use-elf-locale'
import { cn } from '../../lib/utils'
import { useCommandContext } from './context'

const props = defineProps<CommandListProps>()
const { t } = useElfLocale()
const command = useCommandContext()
</script>

<template>
  <ListboxContent
    :id="command?.listId"
    data-slot="command-list"
    :aria-label="props.label ?? t('search')"
    :class="cn('max-h-80 scroll-py-1 overflow-x-hidden overflow-y-auto p-1', props.class)"
  >
    <slot />
  </ListboxContent>
</template>
