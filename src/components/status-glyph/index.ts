import type { PrimitiveProps } from 'reka-ui'
import type { VariantProps } from 'class-variance-authority'
import type { HTMLAttributes } from 'vue'
import { cva } from 'class-variance-authority'

export { default as StatusGlyph } from './StatusGlyph.vue'

export const statusGlyphVariants = cva(
  'inline-flex items-center gap-1.5 align-middle',
  {
    variants: {
      status: {
        ok: '[&_svg]:text-success-text',
        warning: '[&_svg]:text-warning-text',
        error: '[&_svg]:text-destructive-text',
        info: '[&_svg]:text-info-text',
        pending: '[&_svg]:text-muted-foreground',
        unknown: '[&_svg]:text-muted-foreground',
      },
      size: {
        sm: 'text-xs [&_svg]:size-3.5',
        default: 'text-sm [&_svg]:size-4',
        lg: 'text-base [&_svg]:size-5',
      },
    },
    defaultVariants: {
      status: 'unknown',
      size: 'default',
    },
  },
)

export type StatusGlyphVariants = VariantProps<typeof statusGlyphVariants>

/** The states a glyph can show. Every state has its own shape, so colour is never the only cue. */
export type StatusGlyphStatus = NonNullable<StatusGlyphVariants['status']>

export interface StatusGlyphProps extends PrimitiveProps {
  /**
   * The state to show: `ok` (circle with a check), `warning` (triangle), `error` (square with a cross), `info` (hexagon),
   * `pending` (dashed ring) or `unknown` (diamond with a question mark).
   */
  status?: StatusGlyphStatus
  /**
   * Text that states the state ("Sync failed", "Online"). It replaces the default word of the status ("Error", "OK") and is
   * what screen readers read, so it should say the state, not only name the thing.
   */
  label?: string
  /** Hide the text visually. It stays available to screen readers, so use it only where the context already names the state. */
  hideLabel?: boolean
  /**
   * Announce changes: the glyph becomes a polite status region, so a screen reader reads the new label once when the state
   * changes (and nothing on first render), and the glyph settles into place once. It never pulses or loops.
   */
  live?: boolean
  /** Size of the glyph and its text. */
  size?: StatusGlyphVariants['size']
  /** Extra classes, merged with the base classes through `cn()`. */
  class?: HTMLAttributes['class']
}
