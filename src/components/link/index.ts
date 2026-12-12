import type { VariantProps } from 'class-variance-authority'
import type { PrimitiveProps } from 'reka-ui'
import type { HTMLAttributes } from 'vue'
import { cva } from 'class-variance-authority'

export { default as Link } from './Link.vue'

/**
 * Link styles. Every variant is underlined at rest, because the underline is what tells people a piece of text goes
 * somewhere; hover thickens it to 2px. Keyboard focus draws a 2px `ring` outline, which forced-colors mode keeps.
 */
export const linkVariants = cva(
  'rounded-sm underline decoration-1 wrap-anywhere underline-offset-4 transition-[color,text-decoration-color,text-decoration-thickness] outline-none hover:decoration-2 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring motion-reduce:transition-none [&_svg]:pointer-events-none [&_svg]:shrink-0',
  {
    variants: {
      variant: {
        inline: 'text-primary',
        muted: 'text-muted-foreground hover:text-foreground',
        standalone: 'inline-flex items-center gap-1 font-medium text-primary',
      },
    },
    defaultVariants: {
      variant: 'inline',
    },
  },
)

export type LinkVariants = VariantProps<typeof linkVariants>

export interface LinkProps extends PrimitiveProps {
  /**
   * `inline` (default) is a link inside running text: primary colour, always underlined. `muted` is for secondary links in
   * captions, footers and metadata: muted colour, still underlined, foreground on hover. `standalone` is a link on its own
   * line ("View all matches"): medium weight, underlined, with room for a trailing icon.
   */
  variant?: LinkVariants['variant']
  /**
   * Opens the link in a new tab: sets `target="_blank"` and `rel="noopener noreferrer"`, adds an external-link icon and a
   * visually hidden "(opens in a new tab)" (locale message `opensInNewTab`). When it is not set, a `target="_blank"`
   * attribute turns the same behaviour on. Set it to `false` to opt out.
   */
  external?: boolean
  /** Visually hidden text added to the accessible name of an external link. Defaults to the locale message `opensInNewTab`. */
  externalLabel?: string
  /** Adds a trailing arrow for a link that moves forward (a standalone "View all" link). Not shown on external links, which get their own icon. */
  arrow?: boolean
  /** Extra classes, merged with the base classes through `cn()`. */
  class?: HTMLAttributes['class']
}
