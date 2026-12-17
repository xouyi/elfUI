<script setup lang="ts">
import type { HoldButtonProps } from './index'
import { computed, onBeforeUnmount, ref, useId } from 'vue'
import { useElfLocale } from '../../composables/use-elf-locale'
import { cn } from '../../lib/utils'
import { Button } from '../button'
import { VisuallyHidden } from '../visually-hidden'

// The hint and the live region sit beside the button, not inside it, so they do not become part of its name.
defineOptions({
  inheritAttrs: false,
})

const props = withDefaults(defineProps<HoldButtonProps>(), {
  duration: 1000,
  variant: 'default',
  size: 'default',
  disabled: false,
})
const emit = defineEmits<{
  /** The hold finished, or a quick press was confirmed by a second press within 3 seconds. */
  confirm: []
}>()

const { t } = useElfLocale()
const hintId = useId()
const holding = ref(false)
const armed = ref(false)
// Set when a finished hold has already confirmed, so the click that follows the release does not arm the button.
let held = false
let keyDown = false
let holdTimer: ReturnType<typeof setTimeout> | undefined
let armTimer: ReturnType<typeof setTimeout> | undefined

const confirmText = computed(() => props.confirmLabel ?? t('holdButtonConfirm'))
const announcement = computed(() => armed.value ? confirmText.value : holding.value ? props.holdingLabel : undefined)

function confirm() {
  armed.value = false
  clearTimeout(armTimer)
  emit('confirm')
}
function start() {
  if (props.disabled || holding.value) return
  held = false
  holding.value = true
  holdTimer = setTimeout(() => {
    holding.value = false
    held = true
    confirm()
  }, props.duration)
}
function cancel() {
  clearTimeout(holdTimer)
  holding.value = false
}
// A press that ends before the duration: the first one arms the button, a second one within 3 seconds confirms.
function tap() {
  if (props.disabled) return
  if (held) {
    held = false
    return
  }
  if (armed.value) return confirm()
  armed.value = true
  armTimer = setTimeout(() => (armed.value = false), 3000)
}

function onKeydown(event: KeyboardEvent) {
  if (event.key !== ' ' && event.key !== 'Enter') return
  // Taking over both keys keeps the native click out of it: Enter would click on keydown, before the hold is over.
  event.preventDefault()
  if (event.repeat || keyDown) return
  keyDown = true
  start()
}
function onKeyup(event: KeyboardEvent) {
  if (event.key !== ' ' && event.key !== 'Enter') return
  event.preventDefault()
  if (!keyDown) return
  keyDown = false
  cancel()
  tap()
}
function onBlur() {
  keyDown = false
  cancel()
}

onBeforeUnmount(() => {
  clearTimeout(holdTimer)
  clearTimeout(armTimer)
})
</script>

<template>
  <Button
    v-bind="$attrs"
    data-slot="hold-button"
    type="button"
    :variant="props.variant"
    :size="props.size"
    :disabled="props.disabled"
    :aria-describedby="hintId"
    :data-holding="holding ? '' : undefined"
    :data-armed="armed ? '' : undefined"
    :class="cn('touch-none select-none [-webkit-touch-callout:none]', props.class)"
    @pointerdown="(event: PointerEvent) => event.button === 0 && start()"
    @pointerup="cancel"
    @pointercancel="cancel"
    @pointerleave="cancel"
    @contextmenu.prevent
    @click="tap"
    @keydown="onKeydown"
    @keyup="onKeyup"
    @blur="onBlur"
  >
    <svg data-slot="hold-button-ring" viewBox="0 0 20 20" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true" class="size-5 shrink-0 -rotate-90">
      <circle cx="10" cy="10" r="8" pathLength="100" class="opacity-30" />
      <circle
        cx="10"
        cy="10"
        r="8"
        pathLength="100"
        stroke-dasharray="100"
        stroke-linecap="round"
        :stroke-dashoffset="holding ? 0 : 100"
        :style="holding ? { transitionDuration: `${props.duration}ms` } : undefined"
        class="transition-[stroke-dashoffset] duration-(--elf-duration-fast) ease-linear motion-reduce:hidden"
      />
    </svg>
    <template v-if="armed">
      {{ confirmText }}
    </template>
    <template v-else-if="holding && props.holdingLabel">
      {{ props.holdingLabel }}
    </template>
    <slot v-else>
      {{ props.label }}
    </slot>
  </Button>
  <VisuallyHidden :id="hintId">
    {{ t('holdButtonHint') }}
  </VisuallyHidden>
  <VisuallyHidden role="status" aria-live="polite">
    {{ announcement }}
  </VisuallyHidden>
</template>
