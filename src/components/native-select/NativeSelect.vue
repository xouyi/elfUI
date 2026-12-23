<script setup lang="ts">
import type { NativeSelectProps } from './index'
import { ChevronDown } from '@lucide/vue'
import { useVModel } from '@vueuse/core'
import { computed, onMounted, onUpdated, useTemplateRef, watch } from 'vue'
import { cn } from '../../lib/utils'
import { useFieldContext } from '../field'
import { nativeSelectVariants } from './index'

defineOptions({ inheritAttrs: false })

const props = withDefaults(defineProps<NativeSelectProps>(), {
  size: 'default',
  variant: 'default',
  invalid: false,
})

const emits = defineEmits<{
  /** Emitted with the chosen option's value. */
  (e: 'update:modelValue', payload: string | number): void
}>()

const field = useFieldContext()
const invalid = computed(() => props.invalid || Boolean(field?.invalid.value))
const model = useVModel(props, 'modelValue', emits, { passive: true, defaultValue: props.defaultValue })
const select = useTemplateRef<HTMLSelectElement>('select')

// Not `v-model`: with no value it would blank the select instead of leaving the browser's `selected`/first option.
type Option = HTMLOptionElement & { _value?: string | number }
const valueOf = (option: Option) => option._value ?? option.value

function sync() {
  if (!select.value || model.value === undefined)
    return
  select.value.selectedIndex = Array.from(select.value.options).findIndex(option => valueOf(option) === model.value)
}

function onChange() {
  const option = select.value?.selectedOptions[0]
  if (option)
    model.value = valueOf(option)
}

onMounted(sync)
onUpdated(sync)
watch(model, sync, { flush: 'post' })
</script>

<template>
  <div data-slot="native-select-wrapper" :class="cn('relative w-full min-w-0', props.class)">
    <select
      v-bind="$attrs"
      ref="select"
      data-slot="native-select"
      :data-size="props.size !== 'default' ? props.size : undefined"
      :data-variant="props.variant !== 'default' ? props.variant : undefined"
      :aria-invalid="invalid ? 'true' : undefined"
      :class="cn('peer', nativeSelectVariants({ size: props.size, variant: props.variant }))"
      @change="onChange"
    >
      <slot />
    </select>
    <ChevronDown
      data-slot="native-select-icon"
      aria-hidden="true"
      :class="cn('pointer-events-none absolute top-1/2 end-3 size-4 -translate-y-1/2 text-muted-foreground peer-disabled:opacity-50', props.variant === 'underline' && 'end-0')"
    />
  </div>
</template>
