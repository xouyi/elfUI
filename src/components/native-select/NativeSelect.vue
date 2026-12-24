<script setup lang="ts" generic="T extends NativeSelectValue = string | number">
import type { NativeSelectProps, NativeSelectValue } from './index'
import { ChevronDown } from '@lucide/vue'
import { useVModel } from '@vueuse/core'
import { computed, onMounted, onUpdated, useTemplateRef, watch } from 'vue'
import { glassClasses } from '../../lib/glass'
import { cn } from '../../lib/utils'
import { useFieldContext } from '../field'
import { nativeSelectListClass, nativeSelectVariants } from './index'

defineOptions({ inheritAttrs: false })

const props = withDefaults(defineProps<NativeSelectProps<T>>(), {
  size: 'default',
  variant: 'default',
  invalid: false,
  multiple: false,
  rows: 4,
  glass: false,
})

const emits = defineEmits<{
  /** Emitted with the chosen option's value, or the array of chosen values with `multiple`. */
  (e: 'update:modelValue', payload: T): void
}>()

const field = useFieldContext()
const invalid = computed(() => props.invalid || Boolean(field?.invalid.value))
// VueUse cannot follow the generic, so it sees the widest value type.
const model = useVModel(props as NativeSelectProps<NativeSelectValue>, 'modelValue', emits as (e: 'update:modelValue', payload: NativeSelectValue) => void, { passive: true, defaultValue: props.defaultValue })
const select = useTemplateRef<HTMLSelectElement>('select')
// The underline variant has no surface, so there is nothing to frost.
const glass = computed(() => props.glass && props.variant !== 'underline')

// Not `v-model`: with no value it would blank the select instead of leaving the browser's `selected`/first option.
type Option = HTMLOptionElement & { _value?: string | number }
const valueOf = (option: Option) => option._value ?? option.value

function sync() {
  if (!select.value || model.value === undefined)
    return
  const options = Array.from(select.value.options)
  if (props.multiple) {
    const chosen: NativeSelectValue[] = ([] as NativeSelectValue[]).concat(model.value)
    for (const option of options)
      option.selected = chosen.includes(valueOf(option))
  }
  else {
    select.value.selectedIndex = options.findIndex(option => valueOf(option) === model.value)
  }
}

function onChange() {
  const chosen = Array.from(select.value!.selectedOptions, valueOf)
  if (props.multiple)
    model.value = chosen
  else if (chosen.length)
    model.value = chosen[0]
}

onMounted(sync)
onUpdated(sync)
// Deep: a `multiple` model may be changed in place (`push`).
watch(model, sync, { flush: 'post', deep: true })
</script>

<template>
  <div data-slot="native-select-wrapper" :class="cn('relative w-full min-w-0', props.class)">
    <select
      v-bind="$attrs"
      ref="select"
      data-slot="native-select"
      data-elf-corner="flat"
      :data-size="props.size !== 'default' ? props.size : undefined"
      :data-variant="props.variant !== 'default' ? props.variant : undefined"
      :data-glass="glass ? '' : undefined"
      :multiple="props.multiple"
      :size="props.multiple ? props.rows : undefined"
      :aria-invalid="invalid ? 'true' : undefined"
      :class="cn(
        'peer',
        nativeSelectVariants({ size: props.size, variant: props.variant }),
        props.multiple && nativeSelectListClass,
        glass && glassClasses,
      )"
      @change="onChange"
    >
      <slot />
    </select>
    <ChevronDown
      v-if="!props.multiple"
      data-slot="native-select-icon"
      aria-hidden="true"
      :class="cn('pointer-events-none absolute top-1/2 end-3 size-4 -translate-y-1/2 text-muted-foreground peer-disabled:opacity-50', props.variant === 'underline' && 'end-0')"
    />
  </div>
</template>
