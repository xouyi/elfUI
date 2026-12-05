import { mount } from '@vue/test-utils'
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest'
import { defineComponent, h } from 'vue'
import { Breadcrumb, BreadcrumbEllipsis } from '../breadcrumb'
import { createDataTableColumnHelper, DataTable } from '../data-table'
import { Dialog, DialogContent, DialogFooter, DialogTitle } from '../dialog'
import { Pagination, PaginationContent, PaginationEllipsis, PaginationNext, PaginationPrev, SimplePagination } from '../pagination'
import { Sheet, SheetContent, SheetTitle } from '../sheet'
import { SidebarProvider, SidebarRail, SidebarTrigger } from '../sidebar'
import { Slider } from '../slider'
import { Spinner } from '../spinner'
import { StatCard } from '../stat-card'
import { toast, Toaster } from '../toast'
import { ConfigProvider } from '.'

let wrapper: ReturnType<typeof mount> | undefined
afterEach(() => {
  toast.dismiss()
  wrapper?.unmount()
  wrapper = undefined
  document.body.innerHTML = ''
})
beforeEach(() => {
  vi.stubGlobal('matchMedia', (query: string) => ({ matches: false, media: query, addEventListener: () => {}, removeEventListener: () => {}, addListener: () => {}, removeListener: () => {}, onchange: null, dispatchEvent: () => false }))
})

/** Mounts `render()` inside an `ElfConfigProvider` (or bare when `locale` is undefined). */
function show(locale: string | undefined, render: () => ReturnType<typeof h>) {
  const Root = defineComponent({
    setup: () => () => (locale ? h(ConfigProvider, { locale }, () => render()) : render()),
  })
  wrapper = mount(Root, { attachTo: document.body })
  return wrapper
}
const flush = () => new Promise(r => setTimeout(r, 60))
const region = () => document.body.querySelector('[data-slot="toaster"]')?.closest('[role="region"]')?.getAttribute('aria-label')
const text = () => document.body.textContent ?? ''

describe('i18n: built-in texts follow the locale', () => {
  it('Spinner', () => {
    expect(show(undefined, () => h(Spinner)).text()).toBe('Loading')
    wrapper!.unmount()
    expect(show('tr', () => h(Spinner)).text()).toBe('Yükleniyor')
    wrapper!.unmount()
    expect(show('tr', () => h(Spinner, { label: 'Wait' })).text()).toBe('Wait')
  })

  it('StatCard loading label', () => {
    const card = (props = {}) => () => h(StatCard, { label: 'Users', loading: true, ...props })
    expect(show(undefined, card()).get('[role="status"]').text()).toBe('Loading')
    wrapper!.unmount()
    expect(show('tr', card()).get('[role="status"]').text()).toBe('Yükleniyor')
    wrapper!.unmount()
    expect(show('tr', card({ loadingLabel: 'Hold on' })).get('[role="status"]').text()).toBe('Hold on')
  })

  it('Breadcrumb and its ellipsis', () => {
    const tree = (props = {}, ellipsis = {}) => () => h(Breadcrumb, props, () => h(BreadcrumbEllipsis, ellipsis))
    let w = show(undefined, tree())
    expect(w.get('nav').attributes('aria-label')).toBe('Breadcrumb')
    expect(w.text()).toBe('More')
    w.unmount()
    w = show('tr', tree())
    expect(w.get('nav').attributes('aria-label')).toBe('İçerik yolu')
    expect(w.text()).toBe('Daha fazla')
    w.unmount()
    w = show('tr', tree({ ariaLabel: 'Path' }, { label: 'Hidden' }))
    expect(w.get('nav').attributes('aria-label')).toBe('Path')
    expect(w.text()).toBe('Hidden')
  })

  const pagination = (props: Record<string, unknown> = {}, ellipsis: Record<string, unknown> = {}) => () => h(Pagination, { total: 100, itemsPerPage: 10, ...props }, () => h(PaginationContent, null, () => [h(PaginationPrev), h(PaginationEllipsis, ellipsis), h(PaginationNext)]))

  it('Pagination, PaginationPrev, PaginationNext and PaginationEllipsis', () => {
    let w = show(undefined, pagination())
    expect(w.get('nav, [aria-label]').attributes('aria-label')).toBe('Pagination')
    expect(w.text()).toContain('Previous')
    expect(w.text()).toContain('Next')
    expect(w.text()).toContain('More pages')
    w.unmount()
    w = show('tr', pagination())
    expect(w.get('[data-slot="pagination"]').attributes('aria-label')).toBe('Sayfalama')
    expect(w.text()).toContain('Önceki')
    expect(w.text()).toContain('Sonraki')
    expect(w.text()).toContain('Diğer sayfalar')
    w.unmount()
    w = show('tr', pagination({ ariaLabel: 'Pages' }, { label: 'Gap' }))
    expect(w.get('[data-slot="pagination"]').attributes('aria-label')).toBe('Pages')
    expect(w.text()).toContain('Gap')
  })

  it('SimplePagination', () => {
    const simple = (props = {}) => () => h(SimplePagination, { total: 100, itemsPerPage: 10, ...props })
    let w = show(undefined, simple())
    expect(w.get('[data-slot="simple-pagination"]').attributes('aria-label')).toBe('Pagination')
    expect(w.get('[data-slot="simple-pagination-prev"]').attributes('aria-label')).toBe('Previous')
    expect(w.get('[data-slot="simple-pagination-next"]').attributes('aria-label')).toBe('Next')
    w.unmount()
    w = show('tr', simple())
    expect(w.get('[data-slot="simple-pagination"]').attributes('aria-label')).toBe('Sayfalama')
    expect(w.get('[data-slot="simple-pagination-prev"]').attributes('aria-label')).toBe('Önceki')
    expect(w.get('[data-slot="simple-pagination-next"]').text()).toBe('Sonraki')
    w.unmount()
    w = show('tr', simple({ prevLabel: 'Back', nextLabel: 'Forward', ariaLabel: 'Pager' }))
    expect(w.get('[data-slot="simple-pagination"]').attributes('aria-label')).toBe('Pager')
    expect(w.get('[data-slot="simple-pagination-prev"]').text()).toBe('Back')
    expect(w.get('[data-slot="simple-pagination-next"]').attributes('aria-label')).toBe('Forward')
  })

  it('SidebarTrigger and SidebarRail', () => {
    const tree = (props = {}) => () => h(SidebarProvider, null, () => [h(SidebarTrigger, props), h(SidebarRail, props)])
    let w = show(undefined, tree())
    expect(w.get('[data-slot="sidebar-trigger"]').text()).toBe('Toggle sidebar')
    expect(w.get('[data-slot="sidebar-rail"]').attributes('aria-label')).toBe('Toggle sidebar')
    w.unmount()
    w = show('tr', tree())
    expect(w.get('[data-slot="sidebar-trigger"]').text()).toBe('Kenar çubuğunu aç/kapat')
    expect(w.get('[data-slot="sidebar-rail"]').attributes('aria-label')).toBe('Kenar çubuğunu aç/kapat')
    w.unmount()
    w = show('tr', tree({ label: 'Menu' }))
    expect(w.get('[data-slot="sidebar-trigger"]').text()).toBe('Menu')
    expect(w.get('[data-slot="sidebar-rail"]').attributes('aria-label')).toBe('Menu')
  })

  it('Dialog close button and footer close', async () => {
    const dialog = () => () => h(Dialog, { defaultOpen: true }, () => h(DialogContent, null, () => [h(DialogTitle, null, () => 'T'), h(DialogFooter, { showCloseButton: true })]))
    show(undefined, dialog())
    await flush()
    expect(document.body.querySelector('[data-slot="dialog-close"]')?.textContent).toBe('Close')
    expect(document.body.querySelector('[data-slot="dialog-footer"]')?.textContent).toBe('Close')
    wrapper!.unmount()
    document.body.innerHTML = ''
    show('tr', dialog())
    await flush()
    expect(document.body.querySelector('[data-slot="dialog-close"]')?.textContent).toBe('Kapat')
    expect(document.body.querySelector('[data-slot="dialog-footer"]')?.textContent).toBe('Kapat')
  })

  it('Sheet close button', async () => {
    const sheet = () => () => h(Sheet, { defaultOpen: true }, () => h(SheetContent, null, () => h(SheetTitle, null, () => 'T')))
    show(undefined, sheet())
    await flush()
    expect(document.body.querySelector('[data-slot="sheet-close"]')?.textContent).toBe('Close')
    wrapper!.unmount()
    document.body.innerHTML = ''
    show('tr', sheet())
    await flush()
    expect(document.body.querySelector('[data-slot="sheet-close"]')?.textContent).toBe('Kapat')
  })

  it('Toaster region and close button', async () => {
    const tree = (props = {}) => () => h(Toaster, props)
    show(undefined, tree())
    toast('Hello')
    await flush()
    expect(region()).toBe('Notifications (F8)')
    expect(document.body.querySelector('[data-slot="toast-close"]')?.textContent).toBe('Close')
    wrapper!.unmount()
    toast.dismiss()
    document.body.innerHTML = ''
    show('tr', tree())
    toast('Merhaba')
    await flush()
    expect(region()).toBe('Bildirimler (F8)')
    expect(document.body.querySelector('[data-slot="toast-close"]')?.textContent).toBe('Kapat')
    wrapper!.unmount()
    toast.dismiss()
    document.body.innerHTML = ''
    show('tr', tree({ label: 'Alerts', closeLabel: 'Dismiss' }))
    toast('Merhaba')
    await flush()
    expect(region()).toBe('Alerts')
    expect(document.body.querySelector('[data-slot="toast-close"]')?.textContent).toBe('Dismiss')
  })

  it('Slider range thumb names', () => {
    const slider = (props = {}) => () => h(Slider, { defaultValue: [10, 60], ...props })
    const names = (w: ReturnType<typeof mount>) => w.findAll('[role="slider"]').map(t => t.attributes('aria-label'))
    let w = show(undefined, slider())
    expect(names(w)).toEqual(['Minimum', 'Maximum'])
    w.unmount()
    w = show('tr', slider())
    expect(names(w)).toEqual(['En az', 'En çok'])
    w.unmount()
    w = show('tr', slider({ thumbLabels: ['Low', 'High'] }))
    expect(names(w)).toEqual(['Low', 'High'])
  })

  it('DataTable built-in texts', () => {
    const col = createDataTableColumnHelper<{ n: number }>()
    const columns = [col.accessor('n', { header: 'N' })]
    const many = Array.from({ length: 25 }, (_, n) => ({ n }))
    const table = (props = {}) => () => h(DataTable as any, { columns, data: many, searchable: true, ...props })
    let w = show(undefined, table())
    expect(w.get('input').attributes('aria-label')).toBe('Search')
    expect(w.get('[data-slot="simple-pagination-prev"]').text()).toBe('Previous')
    w.unmount()
    w = show('tr', table())
    expect(w.get('input').attributes('aria-label')).toBe('Ara')
    expect(w.get('input').attributes('placeholder')).toBe('Ara')
    expect(w.get('[data-slot="simple-pagination-prev"]').text()).toBe('Önceki')
    expect(w.get('[data-slot="simple-pagination"]').attributes('aria-label')).toBe('Sayfalama')
    w.unmount()
    w = show('tr', table({ labels: { search: 'Find' } }))
    expect(w.get('input').attributes('aria-label')).toBe('Find')
    w.unmount()
    w = show('tr', table({ data: [] }))
    expect(w.text()).toContain('Sonuç yok')
    w.unmount()
    w = show('tr', table({ data: [], loading: true }))
    expect(w.text()).toContain('Yükleniyor')
    expect(text()).not.toContain('Loading')
  })
})
