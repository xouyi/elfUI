<script setup lang="ts">
import type { ComboboxCancelProps } from './index'
import { X } from '@lucide/vue'
import { reactiveOmit } from '@vueuse/core'
import { ComboboxCancel, useForwardProps } from 'reka-ui'
import { useElfLocale } from '../../composables/use-elf-locale'
import { cn } from '../../lib/utils'

const props = defineProps<ComboboxCancelProps>()
const { t } = useElfLocale()
const delegatedProps = reactiveOmit(props, 'class', 'label')
const forwardedProps = useForwardProps(delegatedProps)
</script>

<template>
  <ComboboxCancel
    data-slot="combobox-cancel"
    v-bind="forwardedProps"
    :aria-label="props.label ?? t('clear')"
    :class="cn(
      'inline-flex size-6 shrink-0 items-center justify-center rounded-sm text-muted-foreground transition-colors outline-none hover:text-foreground focus-visible:ring-3 focus-visible:ring-ring/50 disabled:pointer-events-none',
      props.class,
    )"
  >
    <slot>
      <X class="size-4" />
    </slot>
  </ComboboxCancel>
</template>
