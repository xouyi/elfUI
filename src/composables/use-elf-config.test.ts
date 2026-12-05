import { mount } from '@vue/test-utils'
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest'
import { defineComponent, h, nextTick } from 'vue'
import { AlertDialog, AlertDialogContent, AlertDialogDescription, AlertDialogTitle } from '../components/alert-dialog'
import { Combobox, ComboboxList } from '../components/combobox'
import { ConfigProvider } from '../components/config-provider'
import { Dialog, DialogContent, DialogDescription, DialogTitle } from '../components/dialog'
import { DropdownMenu, DropdownMenuContent, DropdownMenuTrigger } from '../components/dropdown-menu'
import { HoverCard, HoverCardContent, HoverCardTrigger } from '../components/hover-card'
import { Popover, PopoverContent, PopoverTrigger } from '../components/popover'
import { Select, SelectContent, SelectItem, SelectTrigger } from '../components/select'
import { Sheet, SheetContent, SheetDescription, SheetTitle } from '../components/sheet'
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from '../components/tooltip'
import { useElfConfig } from './use-elf-config'

let wrapper: ReturnType<typeof mount> | undefined
beforeEach(() => {
  vi.stubGlobal('matchMedia', (query: string) => ({ matches: false, media: query, addEventListener: () => {}, removeEventListener: () => {}, addListener: () => {}, removeListener: () => {}, onchange: null, dispatchEvent: () => false }))
  vi.stubGlobal('ResizeObserver', class { observe() {} unobserve() {} disconnect() {} })
})
afterEach(() => {
  wrapper?.unmount()
  wrapper = undefined
  document.body.innerHTML = ''
})

/** One open overlay per case: the slot selector of its content surface and a factory. */
const overlays: Record<string, { selector: string, render: (contentProps: Record<string, unknown>) => ReturnType<typeof h> }> = {
  Dialog: {
    selector: '[data-slot="dialog-content"]',
    render: p => h(Dialog, { defaultOpen: true }, () => h(DialogContent, p, () => [h(DialogTitle, null, () => 'T'), h(DialogDescription, null, () => 'D')])),
  },
  AlertDialog: {
    selector: '[data-slot="alert-dialog-content"]',
    render: p => h(AlertDialog, { defaultOpen: true }, () => h(AlertDialogContent, p, () => [h(AlertDialogTitle, null, () => 'T'), h(AlertDialogDescription, null, () => 'D')])),
  },
  Sheet: {
    selector: '[data-slot="sheet-content"]',
    render: p => h(Sheet, { defaultOpen: true }, () => h(SheetContent, p, () => [h(SheetTitle, null, () => 'T'), h(SheetDescription, null, () => 'D')])),
  },
  Popover: {
    selector: '[data-slot="popover-content"]',
    render: p => h(Popover, { defaultOpen: true }, () => [h(PopoverTrigger, null, () => 'Open'), h(PopoverContent, p, () => 'Body')]),
  },
  HoverCard: {
    selector: '[data-slot="hover-card-content"]',
    render: p => h(HoverCard, { defaultOpen: true }, () => [h(HoverCardTrigger, null, () => 'Open'), h(HoverCardContent, p, () => 'Body')]),
  },
  Tooltip: {
    selector: '[data-slot="tooltip-content"]',
    render: p => h(TooltipProvider, null, () => h(Tooltip, { defaultOpen: true }, () => [h(TooltipTrigger, null, () => 'Open'), h(TooltipContent, p, () => 'Body')])),
  },
  DropdownMenu: {
    selector: '[data-slot="dropdown-menu-content"]',
    render: p => h(DropdownMenu, { defaultOpen: true }, () => [h(DropdownMenuTrigger, null, () => 'Open'), h(DropdownMenuContent, p, () => 'Body')]),
  },
  Select: {
    selector: '[data-slot="select-content"]',
    render: p => h(Select, { defaultOpen: true, defaultValue: 'a' }, () => [h(SelectTrigger, null, () => 'Open'), h(SelectContent, p, () => h(SelectItem, { value: 'a' }, () => 'A'))]),
  },
  Combobox: {
    selector: '[data-slot="combobox-list"]',
    render: p => h(Combobox, { defaultOpen: true }, () => h(ComboboxList, p, () => 'Body')),
  },
}

function mountOverlay(name: string, options: { portalTo?: string | HTMLElement, contentPortalTo?: string | HTMLElement, provider?: boolean }) {
  const { render } = overlays[name]
  const contentProps = options.contentPortalTo ? { portalTo: options.contentPortalTo } : {}
  const Root = defineComponent({
    setup: () => () => options.provider
      ? h(ConfigProvider, { portalTo: options.portalTo }, () => render(contentProps))
      : render(contentProps),
  })
  return mount(Root, { attachTo: document.body })
}

describe('ElfConfigProvider portalTo', () => {
  for (const name of Object.keys(overlays)) {
    describe(name, () => {
      it('portals to body without a provider', async () => {
        wrapper = mountOverlay(name, {})
        await nextTick()
        await nextTick()
        const content = document.querySelector(overlays[name].selector)!
        expect(content).not.toBeNull()
        expect(content.closest('#elf-portal')).toBeNull()
        expect(content.parentElement === document.body || document.body.contains(content)).toBe(true)
      })

      it('portals to the configured selector', async () => {
        const target = document.createElement('div')
        target.id = 'elf-portal'
        document.body.append(target)
        wrapper = mountOverlay(name, { provider: true, portalTo: '#elf-portal' })
        await nextTick()
        await nextTick()
        expect(target.querySelector(overlays[name].selector)).not.toBeNull()
      })

      it('lets the component prop win over the provider', async () => {
        const configured = document.createElement('div')
        configured.id = 'configured'
        const own = document.createElement('div')
        own.id = 'own'
        document.body.append(configured, own)
        wrapper = mountOverlay(name, { provider: true, portalTo: '#configured', contentPortalTo: own })
        await nextTick()
        await nextTick()
        expect(own.querySelector(overlays[name].selector)).not.toBeNull()
        expect(configured.querySelector(overlays[name].selector)).toBeNull()
      })
    })
  }

  it('accepts an element as target', async () => {
    const target = document.createElement('section')
    document.body.append(target)
    wrapper = mountOverlay('Dialog', { provider: true, portalTo: target })
    await nextTick()
    await nextTick()
    expect(target.querySelector('[data-slot="dialog-content"]')).not.toBeNull()
  })
})

describe('useElfConfig', () => {
  it('returns the defaults without a provider', () => {
    let config!: ReturnType<typeof useElfConfig>
    wrapper = mount(defineComponent({ setup() { config = useElfConfig(); return () => null } }))
    expect(config.portalTo.value).toBe('body')
    expect(config.tooltipDelay.value).toBe(400)
  })

  it('reads the provider and lets nested providers inherit', () => {
    const seen: number[] = []
    const Probe = defineComponent({ setup() { seen.push(useElfConfig().tooltipDelay.value); return () => null } })
    wrapper = mount(defineComponent({
      setup: () => () => h(ConfigProvider, { tooltipDelay: 100, portalTo: '#a' }, () => h(ConfigProvider, { portalTo: '#b' }, () => h(Probe))),
    }))
    expect(seen).toEqual([100])
  })
})
