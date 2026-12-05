<script setup lang="ts">
import type { DialogRootEmits, DialogRootProps } from 'reka-ui'
import type { HTMLAttributes } from 'vue'
import { reactiveOmit } from '@vueuse/core'
import { useForwardPropsEmits } from 'reka-ui'
import { useElfLocale } from '../../composables/use-elf-locale'
import { Dialog, DialogContent, DialogDescription, DialogTitle } from '../dialog'
import Command from './Command.vue'

const props = withDefaults(defineProps<DialogRootProps & {
  /** Accessible title of the dialog, hidden visually. Defaults to the locale message `search`. */
  title?: string
  /** Accessible description of the dialog, hidden visually. Defaults to the locale message `commandPlaceholder`. */
  description?: string
  /** Frosted-glass surface for the dialog and the command inside it. See `ElfCommand`. */
  glass?: boolean
  /** Extra classes for the dialog content, merged with the base classes through `cn()`. */
  class?: HTMLAttributes['class']
  /** Extra classes for the command inside the dialog. */
  commandClass?: HTMLAttributes['class']
}>(), {
  open: undefined,
})
const emits = defineEmits<DialogRootEmits>()
const { t } = useElfLocale()

const delegatedProps = reactiveOmit(props, 'title', 'description', 'glass', 'class', 'commandClass')
const forwarded = useForwardPropsEmits(delegatedProps, emits)
</script>

<template>
  <Dialog v-bind="forwarded">
    <DialogContent
      data-slot="command-dialog"
      :glass="props.glass"
      :show-close-button="false"
      class="top-1/4 translate-y-0 overflow-hidden p-0 sm:max-w-lg" :class="[props.class]"
    >
      <DialogTitle class="sr-only">
        {{ props.title ?? t('search') }}
      </DialogTitle>
      <DialogDescription class="sr-only">
        {{ props.description ?? t('commandPlaceholder') }}
      </DialogDescription>
      <Command :glass="props.glass" class="rounded-lg border-0 bg-transparent" :class="[props.commandClass]">
        <slot />
      </Command>
    </DialogContent>
  </Dialog>
</template>
