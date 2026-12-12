<script setup lang="ts">
import type { StatusGlyphProps } from './index'
import { Primitive } from 'reka-ui'
import { computed, ref, watch } from 'vue'
import { useElfLocale } from '../../composables/use-elf-locale'
import { cn } from '../../lib/utils'
import VisuallyHidden from '../visually-hidden/VisuallyHidden.vue'
import { statusGlyphVariants } from './index'

const props = withDefaults(defineProps<StatusGlyphProps>(), {
  as: 'span',
  status: 'unknown',
  size: 'default',
  hideLabel: false,
  live: false,
})

const { t } = useElfLocale()

const defaultLabel = computed(() => ({
  ok: t('statusOk'),
  warning: t('statusWarning'),
  error: t('statusError'),
  info: t('statusInfo'),
  pending: t('statusPending'),
  unknown: t('statusUnknown'),
})[props.status])

// The settle animation only plays after a change, never on the first render.
const changed = ref(false)
watch(() => props.status, () => {
  changed.value = true
})
</script>

<template>
  <Primitive
    data-slot="status-glyph"
    :data-status="props.status"
    :data-size="props.size"
    :as="props.as"
    :as-child="props.asChild"
    :role="props.live ? 'status' : undefined"
    :class="cn(statusGlyphVariants({ status: props.status, size: props.size }), props.class)"
  >
    <svg
      :key="props.status"
      viewBox="0 0 16 16"
      fill="none"
      aria-hidden="true"
      focusable="false"
      :class="cn('shrink-0', props.live && changed && 'animate-[elf-status-change_var(--elf-duration-slow)_var(--elf-ease-out)_1] motion-reduce:animate-none')"
    >
      <template v-if="props.status === 'ok'">
        <circle cx="8" cy="8" r="7" fill="currentColor" />
        <path data-mark d="M4.8 8.3 7 10.5l4.2-4.6" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" class="stroke-background" />
      </template>
      <template v-else-if="props.status === 'warning'">
        <path d="M8 1.5 15 14H1Z" fill="currentColor" stroke="currentColor" stroke-width="1.2" stroke-linejoin="round" />
        <path data-mark d="M8 6v3.4M8 11.7v.01" stroke-width="1.7" stroke-linecap="round" class="stroke-background" />
      </template>
      <template v-else-if="props.status === 'error'">
        <rect x="1.5" y="1.5" width="13" height="13" rx="1" fill="currentColor" />
        <path data-mark d="m5.6 5.6 4.8 4.8m0-4.8-4.8 4.8" stroke-width="1.7" stroke-linecap="round" class="stroke-background" />
      </template>
      <template v-else-if="props.status === 'info'">
        <path d="M8 1 14.5 4.5v7L8 15l-6.5-3.5v-7Z" fill="currentColor" stroke="currentColor" stroke-width="1" stroke-linejoin="round" />
        <path data-mark d="M8 7.3v4.1M8 4.9v.01" stroke-width="1.7" stroke-linecap="round" class="stroke-background" />
      </template>
      <template v-else-if="props.status === 'pending'">
        <circle cx="8" cy="8" r="6" stroke="currentColor" stroke-width="2" stroke-dasharray="3.1 2.4" />
      </template>
      <template v-else>
        <path d="M8 1 15 8 8 15 1 8Z" fill="currentColor" stroke="currentColor" stroke-width="1" stroke-linejoin="round" />
        <path data-mark d="M6.3 6.5a1.8 1.8 0 1 1 2.6 1.6c-.6.3-.9.7-.9 1.3M8 11.6v.01" stroke-width="1.6" stroke-linecap="round" class="stroke-background" />
      </template>
    </svg>
    <VisuallyHidden v-if="props.hideLabel">
      <slot>{{ props.label ?? defaultLabel }}</slot>
    </VisuallyHidden>
    <span v-else data-slot="status-glyph-label">
      <slot>{{ props.label ?? defaultLabel }}</slot>
    </span>
  </Primitive>
</template>
