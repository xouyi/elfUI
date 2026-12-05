<script setup lang="ts">
import type { NumberFieldDecrementProps } from './index'
import { Minus } from '@lucide/vue'
import { reactiveOmit } from '@vueuse/core'
import { NumberFieldDecrement, useForwardProps } from 'reka-ui'
import { useElfLocale } from '../../composables/use-elf-locale'
import { cn } from '../../lib/utils'

const props = defineProps<NumberFieldDecrementProps>()
const forwarded = useForwardProps(reactiveOmit(props, 'class', 'label'))
const { t } = useElfLocale()
</script>

<template>
  <NumberFieldDecrement
    data-slot="number-field-decrement"
    v-bind="forwarded"
    :aria-label="props.label ?? t('decrement')"
    :class="cn('inline-flex w-9 shrink-0 items-center justify-center text-muted-foreground outline-none transition-colors hover:bg-accent hover:text-accent-foreground focus-visible:bg-accent focus-visible:text-accent-foreground disabled:pointer-events-none disabled:opacity-50 [&_svg]:size-4', props.class)"
  >
    <slot>
      <Minus aria-hidden="true" />
    </slot>
  </NumberFieldDecrement>
</template>
