<script setup lang="ts">
import type { ComboboxEmptyProps } from './index'
import { reactiveOmit } from '@vueuse/core'
import { ComboboxEmpty, useForwardProps } from 'reka-ui'
import { useElfLocale } from '../../composables/use-elf-locale'
import { cn } from '../../lib/utils'

const props = defineProps<ComboboxEmptyProps>()
const { t } = useElfLocale()
const delegatedProps = reactiveOmit(props, 'class')
const forwardedProps = useForwardProps(delegatedProps)
</script>

<template>
  <ComboboxEmpty
    data-slot="combobox-empty"
    v-bind="forwardedProps"
    :class="cn('px-2 py-6 text-center text-sm text-muted-foreground', props.class)"
  >
    <slot>{{ t('noResults') }}</slot>
  </ComboboxEmpty>
</template>
