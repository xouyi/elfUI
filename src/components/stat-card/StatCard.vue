<script setup lang="ts">
import type { StatCardProps } from './index'
import { Minus, TrendingDown, TrendingUp } from '@lucide/vue'
import { useId } from 'vue'
import { useElfLocale } from '../../composables/use-elf-locale'
import { cn } from '../../lib/utils'
import Skeleton from '../skeleton/Skeleton.vue'
import VisuallyHidden from '../visually-hidden/VisuallyHidden.vue'
import { statCardVariants } from './index'

const props = withDefaults(defineProps<StatCardProps>(), {
  variant: 'default',
  trendDirection: 'flat',
  glass: false,
  placeholder: false,
})

const { t } = useElfLocale()
const labelId = useId()
const placeholderId = useId()
const icons = { up: TrendingUp, down: TrendingDown, flat: Minus }
</script>

<template>
  <div
    data-slot="stat-card"
    data-elf-corner="lg"
    :data-variant="props.variant"
    :data-loading="props.loading ? 'true' : undefined"
    :data-glass="props.glass ? '' : undefined"
    :data-placeholder="props.placeholder ? '' : undefined"
    role="group"
    :aria-labelledby="labelId"
    :aria-describedby="props.placeholder ? placeholderId : undefined"
    :aria-busy="props.loading ? 'true' : undefined"
    :class="cn(statCardVariants({ variant: props.variant, glass: props.glass }), props.placeholder && 'border-dashed', props.class)"
  >
    <div :class="props.placeholder ? 'flex items-start justify-between gap-2' : 'contents'">
      <p :id="labelId" data-slot="stat-card-label" class="text-sm font-medium wrap-anywhere text-muted-foreground">
        <slot name="label">
          {{ props.label }}
        </slot>
      </p>
      <template v-if="props.placeholder">
        <span
          data-slot="stat-card-placeholder"
          aria-hidden="true"
          class="shrink-0 rounded-badge border border-dashed px-1.5 py-0.5 text-xs font-medium text-muted-foreground"
        >
          {{ props.placeholderLabel ?? t('samplePlaceholder') }}
        </span>
        <VisuallyHidden :id="placeholderId">
          {{ t('samplePlaceholderDescription') }}
        </VisuallyHidden>
      </template>
    </div>
    <template v-if="props.loading">
      <VisuallyHidden role="status">
        {{ props.loadingLabel ?? t('loading') }}
      </VisuallyHidden>
      <Skeleton class="mt-1 h-8 w-24" />
      <Skeleton class="mt-1 h-4 w-32" />
    </template>
    <template v-else>
      <p data-slot="stat-card-value" class="text-3xl font-semibold tracking-tight wrap-anywhere tabular-nums">
        <slot>
          {{ props.value }}
        </slot>
      </p>
      <div v-if="props.trend || props.hint || $slots.hint" class="flex flex-wrap items-center gap-x-2 text-sm text-muted-foreground">
        <span
          v-if="props.trend"
          data-slot="stat-card-trend"
          :data-direction="props.trendDirection"
          class="inline-flex items-center gap-1 font-medium group-data-[variant=destructive]/stat:text-destructive-text group-data-[variant=success]/stat:text-success-text group-data-[variant=warning]/stat:text-warning-text"
        >
          <component :is="icons[props.trendDirection]" aria-hidden="true" class="size-4" />
          <VisuallyHidden v-if="props.trendLabel">{{ props.trendLabel }}</VisuallyHidden>
          <span :aria-hidden="props.trendLabel ? 'true' : undefined">{{ props.trend }}</span>
        </span>
        <span v-if="props.hint || $slots.hint" data-slot="stat-card-hint" class="wrap-anywhere">
          <slot name="hint">{{ props.hint }}</slot>
        </span>
      </div>
    </template>
  </div>
</template>
