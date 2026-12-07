import type { HTMLAttributes } from 'vue'

export { default as AnnotatedImage } from './AnnotatedImage.vue'

/** One numbered hotspot. The position is a percentage of the image, so the markers follow the image when it scales. */
export interface AnnotatedImageAnnotation {
  /** Horizontal position, 0 (left edge) to 100 (right edge). */
  x: number
  /** Vertical position, 0 (top edge) to 100 (bottom edge). */
  y: number
  /** Short name of the part or spot. It names the marker for assistive technology. */
  title: string
  /** The note text. Shown in the popover and in the note list. */
  body?: string
}

export interface AnnotatedImageProps {
  /** Image URL. Leave it out and put an inline SVG or any other visual in the default slot instead. */
  src?: string
  /** Text alternative of the image. Required with `src`; a visual in the slot names itself (for example `role="img"` and `aria-label` on the SVG). */
  alt?: string
  /** The hotspots, numbered in array order. The array order is also the keyboard and reading order. */
  annotations: AnnotatedImageAnnotation[]
  /** Index of the active annotation, or `null`. Bind with `v-model:active`. */
  active?: number | null
  /** Width divided by height of the image frame. */
  ratio?: number
  /** Accessible name of the group of markers and of the note list. Defaults to the locale text "Annotations". */
  label?: string
  /** Extra classes, merged onto the root element through `cn()`. */
  class?: HTMLAttributes['class']
}

/** Keyboard target for a roving marker: the index to focus after `key`, or `undefined` when the key does nothing. */
export function nextAnnotationIndex(key: string, current: number, count: number): number | undefined {
  if (count <= 0) return undefined
  switch (key) {
    case 'ArrowRight':
    case 'ArrowDown': return (current + 1) % count
    case 'ArrowLeft':
    case 'ArrowUp': return (current - 1 + count) % count
    case 'Home': return 0
    case 'End': return count - 1
    default: return undefined
  }
}

/** Clamp a hotspot coordinate to the image. */
export function clampPercent(value: number): number {
  return Number.isFinite(value) ? Math.min(100, Math.max(0, value)) : 0
}
