<script setup lang="ts">
/**
 * The ElfUI archer mascot (brand/mascot/README.md). Decorative only: alt="" and aria-hidden, the message is always in text.
 * The art is cut for dark backgrounds, so it is hidden in the light themes. Seated poses sit on the top edge of the nearest
 * positioned ancestor (`relative`), lined up by the pose's seat line; `inline` poses are a plain block image.
 */
type Pose = keyof typeof POSES

const props = withDefaults(defineProps<{
  pose: Pose
  /** Display height in CSS pixels (keep it at or under 450 so the art stays sharp). */
  height?: number
  align?: 'left' | 'center' | 'right'
  /** Horizontal distance from the aligned edge. */
  offset?: string
  /** Render as a normal block image instead of sitting on the parent's top edge. */
  inline?: boolean
}>(), { height: 240, align: 'right', offset: '24px', inline: false })

const POSES = {
  'sit-wave': { w: 775, h: 861, seat: 63 },
  'sit-swing': { w: 740, h: 1103, seat: 59 },
  'sit-think': { w: 661, h: 856, seat: 64 },
  'sit-sleep': { w: 448, h: 753, seat: 64 },
  'sit-read': { w: 573, h: 740, seat: 72 },
  'lean-top': { w: 584, h: 755, seat: 69 },
  'sit-sad': { w: 826, h: 867, seat: 99 },
  'lie-top': { w: 1272, h: 717, seat: 99 },
  'stand-front': { w: 363, h: 729, seat: 99 },
  'stand-34': { w: 356, h: 739, seat: 99 },
  'stand-side': { w: 230, h: 727, seat: 99 },
  'stand-back': { w: 292, h: 727, seat: 99 },
} as const

const config = useRuntimeConfig()
const info = computed(() => POSES[props.pose])
const base = computed(() => `${config.app.baseURL}mascot/archer/${props.pose}`)
const width = computed(() => Math.round(props.height * info.value.w / info.value.h))
// Below 200 px the half-size file is already sharp on a 2x screen.
const srcset = computed(() => props.height <= 200 ? `${base.value}@sm.webp 1x, ${base.value}.webp 2x` : `${base.value}.webp`)
</script>

<template>
  <img
    class="elf-mascot"
    :class="inline ? 'elf-mascot--inline' : ['elf-mascot--seated', `elf-mascot--${align}`]"
    :src="height <= 200 ? `${base}@sm.webp` : `${base}.webp`"
    :srcset="srcset"
    :width="width"
    :height="height"
    :style="{ 'height': `${height}px`, '--seat': info.seat, '--offset': offset }"
    alt=""
    aria-hidden="true"
    loading="lazy"
    decoding="async"
    draggable="false"
  >
</template>

<style scoped>
.elf-mascot {
  width: auto;
  max-width: none;
  pointer-events: none;
  user-select: none;
}
.elf-mascot--inline {
  display: block;
}
.elf-mascot--seated {
  position: absolute;
  bottom: 100%;
  /* Move the seat line down onto the parent's top edge. */
  transform: translateY(calc((100 - var(--seat)) * 1%));
  z-index: 1;
}
.elf-mascot--left { left: var(--offset); }
.elf-mascot--right { right: var(--offset); }
.elf-mascot--center { left: 50%; translate: -50% 0; }

/* Seated poses would cover content on narrow screens. */
@media (width < 640px) {
  .elf-mascot--seated { display: none; }
}

/* The art is cut against black; on light themes its edges would show. */
:global(html:is([data-theme='woodelf'], [data-theme='seaelf'], [data-theme='sunelf'], [data-theme='snowelf'], [data-theme='bloomelf'], [data-theme='scrollelf']) img.elf-mascot) {
  display: none;
}
</style>
