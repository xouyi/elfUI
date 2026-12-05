<script setup lang="ts">
import type { ComboboxTriggerProps } from 'reka-ui'
import type { HTMLAttributes } from 'vue'
import { ChevronDown } from '@lucide/vue'
import { reactiveOmit } from '@vueuse/core'
import { ComboboxTrigger, useForwardProps } from 'reka-ui'
import { useElfLocale } from '../../composables/use-elf-locale'
import { cn } from '../../lib/utils'

const props = defineProps<ComboboxTriggerProps & {
  /** Extra classes, merged with the base classes through `cn()`. */
  class?: HTMLAttributes['class']
  /** Accessible name of the toggle button. Defaults to the locale message `search`. */
  label?: string
}>()
const { t } = useElfLocale()
const delegatedProps = reactiveOmit(props, 'class', 'label')
const forwardedProps = useForwardProps(delegatedProps)
</script>

<template>
  <ComboboxTrigger
    data-slot="combobox-trigger"
    v-bind="forwardedProps"
    :aria-label="props.label ?? t('search')"
    :class="cn(
      'inline-flex size-6 shrink-0 items-center justify-center rounded-sm text-muted-foreground transition-colors outline-none hover:text-foreground focus-visible:ring-3 focus-visible:ring-ring/50 disabled:pointer-events-none',
      props.class,
    )"
  >
    <slot>
      <ChevronDown class="size-4" />
    </slot>
  </ComboboxTrigger>
</template>
