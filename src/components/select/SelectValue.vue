<script setup lang="ts">
import type { SelectValueProps } from './index'
import { SelectValue } from 'reka-ui'
import { useElfLocale } from '../../composables/use-elf-locale'

const props = defineProps<SelectValueProps>()
const { t } = useElfLocale()
</script>

<template>
  <SelectValue data-slot="select-value" v-bind="props" :placeholder="props.placeholder ?? t('selectPlaceholder')">
    <slot />
  </SelectValue>
</template>
