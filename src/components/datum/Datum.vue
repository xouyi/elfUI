<script setup lang="ts">
import type { DatumProps } from './index'
import { Clock, Info } from '@lucide/vue'
import { computed, onMounted, ref } from 'vue'
import { useElfLocale } from '../../composables/use-elf-locale'
import { cn } from '../../lib/utils'
import { Popover, PopoverContent, PopoverTrigger } from '../popover'
import VisuallyHidden from '../visually-hidden/VisuallyHidden.vue'
import { datumMoment, formatDatumAge, formatDatumMoment, isDatumStale } from './index'

const props = defineProps<DatumProps>()

defineSlots<{
  /** Extra provenance shown at the bottom of the popover, for example a link to the raw reading or a reviewer. */
  detail?: () => unknown
}>()

const { locale, t } = useElfLocale()

// "Now" is only known on the client: rendering the stale state on the server would mismatch at hydration.
const mounted = ref(false)
onMounted(() => {
  mounted.value = true
})

const asOfMs = computed(() => datumMoment(props.asOf))
const nowMs = computed(() => props.now !== undefined ? datumMoment(props.now) : (mounted.value ? Date.now() : undefined))
const stale = computed(() => isDatumStale(asOfMs.value, nowMs.value, props.staleAfter))

const shown = computed(() => typeof props.value === 'number'
  ? new Intl.NumberFormat(locale.value.code, { maximumFractionDigits: 20 }).format(props.value)
  : props.value)
const triggerName = computed(() => t('datumSourceFor', { label: props.label ?? [shown.value, props.unit].filter(Boolean).join(' ') }))

const measured = computed(() => asOfMs.value === undefined ? undefined : formatDatumMoment(asOfMs.value, locale.value.code, props.timeZone))
const age = computed(() => asOfMs.value === undefined || nowMs.value === undefined ? undefined : formatDatumAge(asOfMs.value, nowMs.value, locale.value.code))
const isoDate = computed(() => asOfMs.value === undefined ? undefined : new Date(asOfMs.value).toISOString())
</script>

<template>
  <span
    data-slot="datum"
    :data-stale="stale ? '' : undefined"
    :class="cn('inline-flex flex-wrap items-center gap-x-1.5 gap-y-0.5', props.class)"
  >
    <span class="inline-flex items-baseline gap-1">
      <span data-slot="datum-value" class="font-medium tabular-nums">{{ shown }}</span>
      <span v-if="props.unit" data-slot="datum-unit" class="text-muted-foreground">{{ props.unit }}</span>
    </span>
    <span v-if="stale" data-slot="datum-stale" class="inline-flex items-center gap-1 text-xs font-medium text-warning-text">
      <Clock aria-hidden="true" class="size-3" />
      {{ t('datumStale') }}
    </span>
    <Popover>
      <PopoverTrigger as-child>
        <button
          type="button"
          data-slot="datum-trigger"
          class="inline-flex size-6 shrink-0 items-center justify-center rounded-md border border-transparent text-muted-foreground transition-colors hover:bg-accent hover:text-accent-foreground focus-visible:border-ring focus-visible:ring-3 focus-visible:ring-ring/50 focus-visible:outline-none motion-reduce:transition-none"
        >
          <Info aria-hidden="true" class="size-4" />
          <VisuallyHidden>{{ triggerName }}</VisuallyHidden>
        </button>
      </PopoverTrigger>
      <PopoverContent data-slot="datum-content" class="w-64 text-sm" :aria-label="triggerName">
        <dl class="grid gap-3">
          <div class="grid gap-0.5">
            <dt class="text-xs text-muted-foreground">
              {{ t('datumSource') }}
            </dt>
            <dd data-slot="datum-source">
              {{ props.source ?? t('datumNotStated') }}
            </dd>
          </div>
          <div class="grid gap-0.5">
            <dt class="text-xs text-muted-foreground">
              {{ t('datumMeasured') }}
            </dt>
            <dd data-slot="datum-measured">
              <time v-if="measured" :datetime="isoDate">{{ measured }}</time>
              <template v-else>
                {{ t('datumNotStated') }}
              </template>
              <span v-if="age" class="text-muted-foreground"> ({{ age }})</span>
              <span v-if="stale" class="font-medium text-warning-text"> · {{ t('datumStale') }}</span>
            </dd>
          </div>
          <div v-if="props.method" class="grid gap-0.5">
            <dt class="text-xs text-muted-foreground">
              {{ t('datumMethod') }}
            </dt>
            <dd data-slot="datum-method">
              {{ props.method }}
            </dd>
          </div>
        </dl>
        <div v-if="$slots.detail" data-slot="datum-detail" class="mt-3 border-t pt-3">
          <slot name="detail" />
        </div>
      </PopoverContent>
    </Popover>
  </span>
</template>
