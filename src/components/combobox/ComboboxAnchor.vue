<script setup lang="ts">
import type { ComboboxAnchorProps } from 'reka-ui'
import type { HTMLAttributes } from 'vue'
import { reactiveOmit } from '@vueuse/core'
import { ComboboxAnchor, useForwardProps } from 'reka-ui'
import { glassClasses } from '../../lib/glass'
import { cn } from '../../lib/utils'

const props = defineProps<ComboboxAnchorProps & {
  /** Extra classes, merged with the base classes through `cn()`. */
  class?: HTMLAttributes['class']
  /** Marks the field as invalid: sets `aria-invalid="true"` and the destructive border and ring. */
  invalid?: boolean
  /**
   * Frosted-glass surface: a translucent background with a backdrop blur, a soft edge and an inner top highlight, drawn
   * from the theme tokens `--elf-glass-*`. Use it over imagery or gradients. It falls back to the opaque field surface
   * when `backdrop-filter` is unsupported, under `prefers-reduced-transparency: reduce` and in forced-colors mode. The
   * element renders `data-glass`.
   */
  glass?: boolean
}>()
const delegatedProps = reactiveOmit(props, 'class', 'invalid', 'glass')
const forwardedProps = useForwardProps(delegatedProps)
</script>

<template>
  <ComboboxAnchor
    data-slot="combobox-anchor"
    :data-glass="props.glass ? '' : undefined"
    v-bind="forwardedProps"
    :aria-invalid="props.invalid ? 'true' : undefined"
    :class="cn(
      'flex min-h-9 w-full min-w-0 items-center gap-1 rounded-md border border-field bg-field-bg px-3 text-base text-foreground transition-[color,box-shadow] md:text-sm',
      'focus-within:border-ring focus-within:ring-3 focus-within:ring-ring/50',
      'has-[input:disabled]:cursor-not-allowed has-[input:disabled]:opacity-50',
      'aria-invalid:border-destructive aria-invalid:ring-destructive/30',
      '[&_svg]:pointer-events-none [&_svg]:shrink-0 [&_svg:not([class*=size-])]:size-4',
      props.glass && glassClasses,
      props.class,
    )"
  >
    <slot />
  </ComboboxAnchor>
</template>
