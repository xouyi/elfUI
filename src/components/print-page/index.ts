import type { HTMLAttributes } from 'vue'

export { default as PrintPage } from './PrintPage.vue'

export type PrintPageSize = 'a4' | 'letter'
export type PrintPageOrientation = 'portrait' | 'landscape'

export interface PrintPageProps {
  /** Paper size: `a4` (210 by 297 mm) or `letter` (215.9 by 279.4 mm). Use one size per document: the browser applies a single `@page` size. */
  size?: PrintPageSize
  /** Paper orientation. */
  orientation?: PrintPageOrientation
  /** Margin on all four sides as a CSS length. It is padding inside the sheet, so it repeats on every printed page of an overflowing sheet. */
  margin?: string
  /** Show the page number in the footer. */
  pageNumbers?: boolean
  /** This sheet's page number, for a document made of several sheets. */
  page?: number
  /** Total number of sheets. With it the footer reads "Page 2 of 5", without it "Page 2". */
  pages?: number
  /** Accessible name of the sheet (for example the document title). */
  label?: string
  /** Extra classes, merged onto the sheet through `cn()`. */
  class?: HTMLAttributes['class']
}

/** Paper dimensions in millimetres. */
export const printPageSizes: Record<PrintPageSize, { width: number, height: number }> = {
  a4: { width: 210, height: 297 },
  letter: { width: 215.9, height: 279.4 },
}

export const MM_PER_INCH = 25.4
export const CSS_PX_PER_INCH = 96

/** Sheet dimensions in millimetres for a size and orientation. */
export function resolvePrintPage(size: PrintPageSize = 'a4', orientation: PrintPageOrientation = 'portrait') {
  const { width, height } = printPageSizes[size] ?? printPageSizes.a4
  return orientation === 'landscape' ? { width: height, height: width } : { width, height }
}

/** Scale that makes a sheet of `widthMm` fit a container of `containerPx`; never above 1 and 1 while the width is unknown. */
export function fitPrintPage(widthMm: number, containerPx: number): number {
  if (!(containerPx > 0)) return 1
  const sheetPx = widthMm / MM_PER_INCH * CSS_PX_PER_INCH
  return Math.min(1, containerPx / sheetPx)
}

/** The `@page` rule that makes the browser print on the same paper the sheet shows. Margins live inside the sheet, so the page margin is 0. */
export function printPageRule(size: PrintPageSize = 'a4', orientation: PrintPageOrientation = 'portrait'): string {
  return `@page { size: ${size === 'letter' ? 'letter' : 'A4'} ${orientation === 'landscape' ? 'landscape' : 'portrait'}; margin: 0; }`
}
