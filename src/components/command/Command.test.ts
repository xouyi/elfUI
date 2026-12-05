import { mount } from '@vue/test-utils'
import { afterEach, describe, expect, it } from 'vitest'
import { h, nextTick } from 'vue'
import { ConfigProvider } from '../config-provider'
import { Command, CommandEmpty, CommandGroup, CommandInput, CommandItem, CommandList, CommandSeparator, CommandShortcut } from '.'

let wrapper: ReturnType<typeof mount> | undefined

function command(rootProps: Record<string, unknown> = {}, onSelect?: (v: string) => void) {
  wrapper = mount(Command, {
    props: rootProps,
    slots: {
      default: () => [
        h(CommandInput),
        h(CommandList, () => [
          h(CommandEmpty),
          h(CommandGroup, { heading: 'Pages' }, () => [
            h(CommandItem, { value: 'Schedule', onSelect: () => onSelect?.('Schedule') }, () => ['Schedule', h(CommandShortcut, null, () => 'G S')]),
            h(CommandItem, { value: 'Roster', keywords: ['team'], onSelect: () => onSelect?.('Roster') }, () => 'Roster'),
          ]),
          h(CommandSeparator),
          h(CommandGroup, { heading: 'Account' }, () => [h(CommandItem, { value: 'Profile', disabled: true }, () => 'Profile')]),
        ]),
      ],
    },
    attachTo: document.body,
  })
  return wrapper
}

const labels = () => [...document.querySelectorAll('[data-slot="command-item"]')].map(i => i.textContent?.trim())

afterEach(() => {
  wrapper?.unmount()
  wrapper = undefined
  document.body.innerHTML = ''
})

describe('Command', () => {
  it('renders the input with the locale placeholder, a listbox, groups with headings and a separator', async () => {
    command()
    await nextTick()
    const input = document.querySelector('[data-slot="command-input"]')!
    expect(input.getAttribute('placeholder')).toBe('Type a command or search…')
    expect(input.getAttribute('role')).toBe('combobox')
    expect(input.getAttribute('aria-controls')).toBe(document.querySelector('[role="listbox"]')!.id)
    expect(document.querySelectorAll('[data-slot="command-group"]').length).toBe(2)
    expect(document.querySelector('[data-slot="command-group-heading"]')?.textContent?.trim()).toBe('Pages')
    expect(document.querySelector('[data-slot="command-separator"]')).not.toBeNull()
    expect(document.querySelector('[data-slot="command-shortcut"]')?.textContent).toBe('G S')
    expect(document.querySelector('[data-slot="command-empty"]')).toBeNull()
  })

  it('filters by value and keywords, hides empty groups and separators, then shows the empty text', async () => {
    command()
    const input = document.querySelector<HTMLInputElement>('[data-slot="command-input"]')!
    input.value = 'team'
    input.dispatchEvent(new Event('input'))
    await nextTick()
    expect(labels()).toEqual(['Roster'])
    expect(document.querySelector('[data-slot="command-separator"]')).toBeNull()
    expect([...document.querySelectorAll<HTMLElement>('[data-slot="command-group"]')].map(g => g.style.display)).toEqual(['', 'none'])
    input.value = 'zzz'
    input.dispatchEvent(new Event('input'))
    await nextTick()
    expect(document.querySelector('[data-slot="command-empty"]')?.textContent?.trim()).toBe('No results found.')
  })

  it('does not filter when shouldFilter is false', async () => {
    command({ shouldFilter: false })
    const input = document.querySelector<HTMLInputElement>('[data-slot="command-input"]')!
    input.value = 'zzz'
    input.dispatchEvent(new Event('input'))
    await nextTick()
    expect(labels().length).toBe(3)
  })

  it('emits select when an item is clicked and does not select disabled items', async () => {
    const chosen: string[] = []
    command({}, v => chosen.push(v))
    await nextTick()
    ;(document.querySelectorAll('[data-slot="command-item"]')[1] as HTMLElement).click()
    await nextTick()
    expect(chosen).toEqual(['Roster'])
    expect(document.querySelectorAll('[data-slot="command-item"]')[1]!.getAttribute('aria-selected')).not.toBe('true')
    expect(document.querySelectorAll('[data-slot="command-item"]')[2]!.hasAttribute('data-disabled')).toBe(true)
  })

  it('applies glass and merges classes', () => {
    const w = command({ glass: true, class: 'w-80' })
    expect(w.attributes('data-glass')).toBeDefined()
    expect(w.classes()).toContain('w-80')
    expect(w.classes().join(' ')).toContain('--elf-glass-bg')
  })

  it('uses the Turkish locale texts', async () => {
    wrapper = mount(ConfigProvider, {
      props: { locale: 'tr' },
      slots: { default: () => h(Command, null, () => [h(CommandInput), h(CommandList, () => h(CommandEmpty))]) },
      attachTo: document.body,
    })
    await nextTick()
    expect(document.querySelector('[data-slot="command-input"]')?.getAttribute('placeholder')).toBe('Bir komut yazın veya arayın…')
    expect(document.querySelector('[data-slot="command-empty"]')?.textContent?.trim()).toBe('Sonuç bulunamadı.')
  })
})
