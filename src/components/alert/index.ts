import type { PrimitiveProps } from 'reka-ui'
import type { VariantProps } from 'class-variance-authority'
import type { HTMLAttributes } from 'vue'
import { cva } from 'class-variance-authority'
import { glassClasses } from '../../lib/glass'

export { default as Alert } from './Alert.vue'
export { default as AlertDescription } from './AlertDescription.vue'
export { default as AlertTitle } from './AlertTitle.vue'

export const alertVariants = cva(
  'group/alert relative flex w-full items-start gap-3 rounded-lg border px-4 py-3 text-sm text-foreground',
  {
    variants: {
      variant: {
        default: 'bg-card',
        destructive: 'border-destructive/50 bg-destructive/10',
        success: 'border-success/40 bg-success/10',
        warning: 'border-warning/40 bg-warning/10',
        info: 'border-info/40 bg-info/10',
      },
      glass: {
        true: glassClasses,
        false: '',
      },
    },
    compoundVariants: [
      // The glass edge is replaced by the variant's tinted edge so the meaning survives.
      { variant: 'destructive', glass: true, class: 'border-destructive/50' },
      { variant: 'success', glass: true, class: 'border-success/40' },
      { variant: 'warning', glass: true, class: 'border-warning/40' },
      { variant: 'info', glass: true, class: 'border-info/40' },
    ],
    defaultVariants: {
      variant: 'default',
      glass: false,
    },
  },
)

export type AlertVariants = VariantProps<typeof alertVariants>

export interface AlertProps {
  /** Element or component to render instead of the default `div`. */
  as?: PrimitiveProps['as']
  /** Visual style and default icon. */
  variant?: AlertVariants['variant']
  /**
   * Frosted-glass surface: a translucent background with a backdrop blur, a soft edge and an inner top highlight, drawn
   * from the theme tokens `--elf-glass-*`. The variant stays visible as a tinted edge and icon. It falls back to the
   * opaque card surface when `backdrop-filter` is unsupported, under `prefers-reduced-transparency: reduce` and in
   * forced-colors mode. The element renders `data-glass`.
   */
  glass?: boolean
  /**
   * Live region role. `alert` interrupts assistive technology (assertive), `status` is announced politely and `none`
   * renders no role, for messages that are already on the page when it loads. Defaults to `alert` for the
   * `destructive` variant and `status` for the others. Only content added after load is announced.
   */
  role?: 'alert' | 'status' | 'none'
  /** Show the icon. Replace it with the `icon` slot. */
  showIcon?: boolean
  /** Extra classes, merged with the base classes through `cn()`. */
  class?: HTMLAttributes['class']
}

export interface AlertTitleProps extends PrimitiveProps {
  /** Extra classes, merged with the base classes through `cn()`. */
  class?: HTMLAttributes['class']
}

export interface AlertDescriptionProps extends PrimitiveProps {
  /** Extra classes, merged with the base classes through `cn()`. */
  class?: HTMLAttributes['class']
}
