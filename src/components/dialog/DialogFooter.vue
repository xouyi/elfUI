<script setup lang="ts">
import type { DialogFooterProps } from './index'
import { DialogClose } from 'reka-ui'
import { useElfLocale } from '../../composables/use-elf-locale'
import { cn } from '../../lib/utils'
import { Button } from '../button'

const props = withDefaults(defineProps<DialogFooterProps>(), {
  showCloseButton: false,
})
const { t } = useElfLocale()
</script>

<template>
  <div
    data-slot="dialog-footer"
    :class="cn('flex flex-col-reverse gap-2 sm:flex-row sm:justify-end', props.class)"
  >
    <slot />
    <DialogClose v-if="props.showCloseButton" as-child>
      <Button variant="outline">
        {{ t('close') }}
      </Button>
    </DialogClose>
  </div>
</template>
