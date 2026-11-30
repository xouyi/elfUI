<script setup lang="ts">
import type { HTMLAttributes } from 'vue'
import { glassClasses } from '../../lib/glass'
import { cn } from '../../lib/utils'

const props = defineProps<{
  /**
   * Frosted-glass surface: a translucent background with a backdrop blur, a soft edge and an inner top highlight, drawn
   * from the theme tokens `--elf-glass-*`. Use it over imagery or gradients and keep the text short. It falls back to the
   * opaque card surface when `backdrop-filter` is unsupported, under `prefers-reduced-transparency: reduce` and in
   * forced-colors mode. The card renders `data-glass`.
   */
  glass?: boolean
  /** Extra classes, merged with the base classes through `cn()`. */
  class?: HTMLAttributes['class']
}>()
</script>

<template>
  <div
    data-slot="card"
    :data-glass="props.glass ? '' : undefined"
    :class="cn('flex flex-col gap-6 rounded-xl border bg-card py-6 text-card-foreground shadow-sm', props.glass && glassClasses, props.class)"
  >
    <slot />
  </div>
</template>
