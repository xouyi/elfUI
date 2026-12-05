<script setup lang="ts">
import type { ConfigProviderProps } from './index'
import { ConfigProvider } from 'reka-ui'
import { computed } from 'vue'
import { provideElfLocale } from '../../composables/use-elf-locale'

const props = defineProps<ConfigProviderProps>()

// Provides the ElfUI messages and passes the locale code and direction to Reka UI (date formatting, RTL keyboard handling).
const locale = provideElfLocale(() => props.locale)
const dir = computed(() => props.dir ?? locale.value.dir ?? 'ltr')
</script>

<template>
  <ConfigProvider :locale="locale.code" :dir="dir">
    <slot />
  </ConfigProvider>
</template>
