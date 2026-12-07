import { mount } from '@vue/test-utils'
import { describe, expect, it } from 'vitest'
import { fitPrintPage, PrintPage, printPageRule, resolvePrintPage } from '.'

describe('PrintPage', () => {
  it('renders the slots in a sheet with the @page rule for its paper', () => {
    const w = mount(PrintPage, {
      props: { size: 'letter', orientation: 'landscape', label: 'Report' },
      slots: { default: 'Body', header: 'Head', footer: 'Foot' },
    })
    expect(w.get('article').attributes('aria-label')).toBe('Report')
    expect(w.get('[data-slot="print-page-header"]').text()).toBe('Head')
    expect(w.get('[data-slot="print-page-content"]').text()).toBe('Body')
    expect(w.get('[data-slot="print-page-footer"]').text()).toContain('Foot')
    expect(w.get('style').text()).toBe('@page { size: letter landscape; margin: 0; }')
  })

  it('shows the page number only when asked, with the total when known', () => {
    expect(mount(PrintPage).find('[data-slot="print-page-number"]').exists()).toBe(false)
    expect(mount(PrintPage, { props: { pageNumbers: true, page: 2 } }).get('[data-slot="print-page-number"]').text()).toBe('Page 2')
    expect(mount(PrintPage, { props: { pageNumbers: true, page: 2, pages: 5 } }).get('[data-slot="print-page-number"]').text()).toBe('Page 2 of 5')
  })

  it('resolves paper sizes, orientation and the fit scale', () => {
    expect(resolvePrintPage('a4', 'portrait')).toEqual({ width: 210, height: 297 })
    expect(resolvePrintPage('a4', 'landscape')).toEqual({ width: 297, height: 210 })
    expect(printPageRule()).toBe('@page { size: A4 portrait; margin: 0; }')
    expect(fitPrintPage(210, 0)).toBe(1)
    expect(fitPrintPage(210, 2000)).toBe(1)
    expect(fitPrintPage(210, 360)).toBeCloseTo(360 / 793.7, 2)
  })
})
