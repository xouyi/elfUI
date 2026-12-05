<script setup lang="ts">
import type { ComboboxInputEmits, ComboboxInputProps } from 'reka-ui'
import type { HTMLAttributes } from 'vue'
import { reactiveOmit } from '@vueuse/core'
import { ComboboxInput, useForwardPropsEmits } from 'reka-ui'
import { useElfLocale } from '../../composables/use-elf-locale'
import { cn } from '../../lib/utils'

const props = defineProps<ComboboxInputProps & {
  /** Extra classes, merged with the base classes through `cn()`. */
  class?: HTMLAttributes['class']
  /** Placeholder text. Defaults to the locale message `searchPlaceholder`. */
  placeholder?: string
}>()
const emits = defineEmits<ComboboxInputEmits>()
const { t } = useElfLocale()

const delegatedProps = reactiveOmit(props, 'class', 'placeholder')
const forwarded = useForwardPropsEmits(delegatedProps, emits)
</script>

<template>
  <ComboboxInput
    data-slot="combobox-input"
    v-bind="forwarded"
    :placeholder="props.placeholder ?? t('searchPlaceholder')"
    :class="cn(
      'h-8 min-w-16 flex-1 bg-transparent py-1 text-base text-foreground outline-none selection:bg-primary selection:text-primary-foreground placeholder:text-muted-foreground disabled:cursor-not-allowed md:text-sm',
      props.class,
    )"
  />
</template>
