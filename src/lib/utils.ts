import type { ClassValue } from 'clsx'
import { clsx } from 'clsx'
import { extendTailwindMerge } from 'tailwind-merge'

// An explicit `h-*` in a consumer's `class` replaces a component's `min-h-*` (for example the Button size), so
// `class="h-7"` keeps working on components that use a minimum height to let long content grow.
const twMerge = extendTailwindMerge({ extend: { conflictingClassGroups: { h: ['min-h'] } } })

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs))
}
