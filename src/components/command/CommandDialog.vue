<script setup lang="ts">
import type { CommandDialogProps } from './index'
import type { DialogRootEmits } from 'reka-ui'
import { reactiveOmit } from '@vueuse/core'
import { useForwardPropsEmits } from 'reka-ui'
import { useElfLocale } from '../../composables/use-elf-locale'
import { Dialog, DialogContent, DialogDescription, DialogTitle } from '../dialog'
import Command from './Command.vue'

const props = withDefaults(defineProps<CommandDialogProps>(), {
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
