<script setup lang="ts">
import type { ConfigProviderProps } from './index'
import { ConfigProvider } from 'reka-ui'
import { computed } from 'vue'
import { provideElfConfig } from '../../composables/use-elf-config'
import { provideElfLocale } from '../../composables/use-elf-locale'

// `scrollBody` needs an explicit `undefined` default, otherwise Vue casts an absent boolean-typed prop to `false`.
const props = withDefaults(defineProps<ConfigProviderProps>(), {
  scrollBody: undefined,
})

// Provides the ElfUI messages and defaults, and passes the locale code, direction, portal target, scroll lock and id
// generator to Reka UI (date formatting, RTL keyboard handling, every Reka portal).
const locale = provideElfLocale(() => props.locale)
provideElfConfig(() => ({ portalTo: props.portalTo, tooltipDelay: props.tooltipDelay }))
const dir = computed(() => props.dir ?? locale.value.dir ?? 'ltr')
</script>

<template>
  <ConfigProvider
    :locale="locale.code"
    :dir="dir"
    :teleport-to="props.portalTo"
    :scroll-body="props.scrollBody ?? true"
    :use-id="props.useId"
  >
    <slot />
  </ConfigProvider>
</template>
