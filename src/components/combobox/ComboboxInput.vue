<script setup lang="ts">
import type { ComboboxInputProps } from './index'
import type { ComboboxInputEmits } from 'reka-ui'
import { reactiveOmit } from '@vueuse/core'
import { ComboboxInput, useForwardPropsEmits } from 'reka-ui'
import { useElfLocale } from '../../composables/use-elf-locale'
import { cn } from '../../lib/utils'

const props = defineProps<ComboboxInputProps>()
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
