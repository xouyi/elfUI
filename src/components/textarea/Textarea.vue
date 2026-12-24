<script setup lang="ts">
import type { TextareaProps } from './index'
import { useResizeObserver, useVModel } from '@vueuse/core'
import { computed, nextTick, onMounted, ref, watch } from 'vue'
import { glassClasses } from '../../lib/glass'
import { cn } from '../../lib/utils'
import { textareaVariantClasses } from './index'

const props = withDefaults(defineProps<TextareaProps>(), {
  variant: 'default',
  autoResize: false,
  glass: false,
  invalid: false,
  rows: 3,
})

const emits = defineEmits<{
  /** Emitted with the new value whenever the user edits the text. */
  (e: 'update:modelValue', payload: string): void
}>()

const modelValue = useVModel(props, 'modelValue', emits, {
  passive: true,
  defaultValue: props.defaultValue,
})

// The underline variant has no surface, so there is nothing to frost.
const glass = computed(() => props.glass && props.variant !== 'underline')

const el = ref<HTMLTextAreaElement>()

function resize() {
  const node = el.value
  if (!node || !props.autoResize)
    return
  node.style.height = 'auto'
  // scrollHeight excludes the borders, which box-sizing: border-box adds back.
  node.style.height = `${node.scrollHeight + node.offsetHeight - node.clientHeight}px`
}

watch(modelValue, () => nextTick(resize), { flush: 'post' })
watch(() => [props.autoResize, props.rows], async () => {
  if (!props.autoResize && el.value)
    el.value.style.height = ''
  await nextTick()
  resize()
})
onMounted(resize)

// Wrapping changes with the width, not only with the text.
let lastWidth = 0
useResizeObserver(el, ([entry]) => {
  const width = entry?.contentRect.width ?? 0
  if (width !== lastWidth) {
    lastWidth = width
    resize()
  }
})
</script>

<template>
  <textarea
    ref="el"
    v-model="modelValue"
    data-slot="textarea"
    data-elf-corner="flat"
    :data-variant="props.variant !== 'default' ? props.variant : undefined"
    :data-glass="glass ? '' : undefined"
    :rows="props.rows"
    :maxlength="props.maxlength"
    :aria-invalid="props.invalid ? 'true' : undefined"
    :class="cn(
      'w-full min-w-0 rounded-md border border-field bg-field-bg px-3 py-2 text-base text-foreground transition-[color,box-shadow] outline-none selection:bg-primary selection:text-primary-foreground placeholder:text-muted-foreground disabled:cursor-not-allowed disabled:opacity-50 md:text-sm',
      'focus-visible:border-ring focus-visible:ring-3 focus-visible:ring-ring/50',
      'aria-invalid:border-destructive aria-invalid:ring-destructive/30',
      props.autoResize ? 'resize-none' : 'resize-y',
      textareaVariantClasses[props.variant],
      glass && glassClasses,
      props.class,
    )"
  />
</template>
