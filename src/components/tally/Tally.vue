<script setup lang="ts">
import type { TallyProps } from './index'
import { Undo2 } from '@lucide/vue'
import { useVModel } from '@vueuse/core'
import { NumberFieldRoot } from 'reka-ui'
import type { Ref } from 'vue'
import { computed, ref, useId, watch } from 'vue'
import { useElfLocale } from '../../composables/use-elf-locale'
import { cn } from '../../lib/utils'
import { Button } from '../button'
import { NumberFieldDecrement, NumberFieldIncrement, NumberFieldInput } from '../number-field'
import { VisuallyHidden } from '../visually-hidden'
import { tallyVariants } from './index'

const props = withDefaults(defineProps<TallyProps>(), {
  min: 0,
  step: 1,
  haptics: false,
  history: 0,
  size: 'default',
  disabled: false,
})
const emit = defineEmits<{
  /** The count changed. */
  'update:modelValue': [value: number]
}>()
const model = useVModel(props, 'modelValue', emit, { passive: true, defaultValue: props.defaultValue ?? 0 }) as Ref<number>

const { locale, t } = useElfLocale()
const labelId = useId()
const announcement = ref('')
const past = ref<number[]>([])
let lastChange = 0
let undoTarget: number | undefined

const buttonClass = 'size-(--tally-size) rounded-md bg-secondary text-secondary-foreground hover:bg-secondary/80 active:scale-[0.97] motion-reduce:active:scale-100 [&_svg]:size-6'

const set = (value: number | undefined) => {
  model.value = value ?? props.min
}

watch(model, (value, previous) => {
  announcement.value = new Intl.NumberFormat(locale.value.code).format(value)
  if (value === undoTarget) {
    undoTarget = undefined
    return
  }
  if (props.haptics && typeof navigator !== 'undefined') navigator.vibrate?.(10)
  if (props.history <= 0) return
  // Changes closer than 150 ms are one gesture (holding a button repeats every 60 ms), so one undo takes back the whole hold.
  const now = Date.now()
  if (now - lastChange > 150) past.value = [...past.value, previous].slice(-props.history)
  lastChange = now
})

const canUndo = computed(() => past.value.length > 0 && !props.disabled)
function undo() {
  const previous = past.value.at(-1)
  if (previous === undefined) return
  past.value = past.value.slice(0, -1)
  undoTarget = previous
  model.value = previous
}
</script>

<template>
  <div data-slot="tally" :data-size="props.size" :class="cn(tallyVariants({ size: props.size }), props.class)">
    <span v-if="props.label" :id="labelId" data-slot="tally-label" class="text-sm font-medium wrap-anywhere">{{ props.label }}</span>
    <NumberFieldRoot
      :model-value="model"
      :min="props.min"
      :max="props.max"
      :step="props.step"
      :disabled="props.disabled"
      :locale="locale.code"
      :aria-labelledby="props.label ? labelId : undefined"
      class="flex items-center gap-2"
      @update:model-value="set"
    >
      <NumberFieldDecrement data-slot="tally-decrement" data-elf-corner="flat" :class="buttonClass" />
      <NumberFieldInput
        data-slot="tally-value"
        :aria-labelledby="props.label ? labelId : undefined"
        class="h-(--tally-size) w-auto min-w-(--tally-input) flex-none rounded-md px-2 text-(length:--tally-text) font-semibold field-sizing-content focus-visible:ring-3 focus-visible:ring-ring/50"
      />
      <NumberFieldIncrement data-slot="tally-increment" data-elf-corner="flat" :class="buttonClass" />
      <Button
        v-if="props.history > 0"
        data-slot="tally-undo"
        data-elf-corner="flat"
        variant="ghost"
        size="icon"
        class="size-11"
        :disabled="!canUndo"
        :aria-label="props.undoLabel ?? t('tallyUndo')"
        @click="undo"
      >
        <Undo2 aria-hidden="true" />
      </Button>
    </NumberFieldRoot>
    <VisuallyHidden role="status" aria-live="polite" aria-atomic="true">
      {{ announcement }}
    </VisuallyHidden>
  </div>
</template>
