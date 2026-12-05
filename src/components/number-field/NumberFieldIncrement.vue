<script setup lang="ts">
import type { NumberFieldIncrementProps } from './index'
import { Plus } from '@lucide/vue'
import { reactiveOmit } from '@vueuse/core'
import { NumberFieldIncrement, useForwardProps } from 'reka-ui'
import { useElfLocale } from '../../composables/use-elf-locale'
import { cn } from '../../lib/utils'

const props = defineProps<NumberFieldIncrementProps>()
const forwarded = useForwardProps(reactiveOmit(props, 'class', 'label'))
const { t } = useElfLocale()
</script>

<template>
  <NumberFieldIncrement
    data-slot="number-field-increment"
    v-bind="forwarded"
    :aria-label="props.label ?? t('increment')"
    :class="cn('inline-flex w-9 shrink-0 items-center justify-center text-muted-foreground outline-none transition-colors hover:bg-accent hover:text-accent-foreground focus-visible:bg-accent focus-visible:text-accent-foreground disabled:pointer-events-none disabled:opacity-50 [&_svg]:size-4', props.class)"
  >
    <slot>
      <Plus aria-hidden="true" />
    </slot>
  </NumberFieldIncrement>
</template>
