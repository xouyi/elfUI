/** Why a file was not added. */
export type FileRejectionReason = 'size' | 'type' | 'count'

/** One rejected file, emitted with `@reject` together with the visible message. */
export interface FileRejection {
  file: File
  reason: FileRejectionReason
  /** The localized message shown under the dropzone. */
  message: string
}

/**
 * Whether `file` matches an `accept` string like the native input does: comma separated extensions (`.pdf`), exact
 * MIME types (`image/png`) and wildcards (`image/*`). An empty string accepts everything.
 */
export function matchesAccept(file: Pick<File, 'name' | 'type'>, accept: string | undefined): boolean {
  const tokens = (accept ?? '').split(',').map(token => token.trim().toLowerCase()).filter(Boolean)
  if (!tokens.length)
    return true
  const name = file.name.toLowerCase()
  const type = file.type.toLowerCase()
  return tokens.some((token) => {
    if (token.startsWith('.'))
      return name.endsWith(token)
    if (token.endsWith('/*'))
      return type.startsWith(token.slice(0, -1))
    return type === token
  })
}

/** Formats a byte count in the given locale with Intl unit formatting (`1.5 MB`, `1,5 MB`). */
export function formatFileSize(bytes: number, locale: string): string {
  const units = ['byte', 'kilobyte', 'megabyte', 'gigabyte'] as const
  let value = bytes
  let unit = 0
  while (value >= 1024 && unit < units.length - 1) {
    value /= 1024
    unit++
  }
  return new Intl.NumberFormat(locale, { style: 'unit', unit: units[unit], unitDisplay: 'short', maximumFractionDigits: unit === 0 ? 0 : 1 }).format(value)
}

/** Identity of a file for keys: the same file picked twice is skipped. */
export function fileKey(file: File): string {
  return `${file.name}:${file.size}:${file.lastModified}`
}
