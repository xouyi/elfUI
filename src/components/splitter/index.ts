import type { SplitterGroupProps as RekaSplitterGroupProps, SplitterPanelProps as RekaSplitterPanelProps, SplitterResizeHandleProps as RekaSplitterResizeHandleProps } from 'reka-ui'
import type { HTMLAttributes } from 'vue'

export { default as SplitterGroup } from './SplitterGroup.vue'
export { default as SplitterHandle } from './SplitterHandle.vue'
export { default as SplitterPanel } from './SplitterPanel.vue'

/** Classes of the resize handle: a 1px divider with a larger hit area, a visible keyboard focus ring and a drag highlight. */
export const splitterHandleClass = 'relative flex shrink-0 items-center justify-center bg-border outline-none after:absolute after:content-[\'\'] hover:bg-ring/60 focus-visible:bg-ring focus-visible:ring-2 focus-visible:ring-ring data-[state=drag]:bg-ring data-[disabled]:pointer-events-none data-[disabled]:opacity-50 motion-safe:transition-colors data-[orientation=horizontal]:w-px data-[orientation=horizontal]:cursor-col-resize data-[orientation=horizontal]:after:inset-y-0 data-[orientation=horizontal]:after:-left-1.5 data-[orientation=horizontal]:after:w-3 data-[orientation=vertical]:h-px data-[orientation=vertical]:cursor-row-resize data-[orientation=vertical]:after:inset-x-0 data-[orientation=vertical]:after:-top-1.5 data-[orientation=vertical]:after:h-3'

export interface SplitterGroupProps extends RekaSplitterGroupProps {
  /**
   * Frosted-glass surface: a translucent background with a backdrop blur, a soft edge and an inner top highlight, drawn
   * from the theme tokens `--elf-glass-*`. It falls back to the opaque surface when `backdrop-filter` is unsupported,
   * under `prefers-reduced-transparency: reduce` and in forced-colors mode. The group renders `data-glass`.
   */
  glass?: boolean
  /** Extra classes, merged with the base classes through `cn()`. */
  class?: HTMLAttributes['class']
}

export interface SplitterPanelProps extends RekaSplitterPanelProps {
  /** Extra classes, merged with the base classes through `cn()`. */
  class?: HTMLAttributes['class']
}

export interface SplitterHandleProps extends RekaSplitterResizeHandleProps {
  /** Show a small grip in the middle of the handle, a visual hint that the divider can be dragged. */
  showHandle?: boolean
  /** Accessible name of the handle. Defaults to the locale text `resize`. */
  label?: string
  /** Extra classes, merged with the base classes through `cn()`. */
  class?: HTMLAttributes['class']
}
