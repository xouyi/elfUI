import { mount } from '@vue/test-utils'
import { describe, expect, it } from 'vitest'
import { defineComponent, h, ref } from 'vue'
import ConfigProvider from '../components/config-provider/ConfigProvider.vue'
import { defineElfLocale, elfLocaleEn, elfLocaleTr, resolveElfLocale, useElfLocale } from './use-elf-locale'

const Probe = defineComponent({
  setup() {
    const { t, locale } = useElfLocale()
    return () => h('span', { 'data-code': locale.value.code }, t('removeItem', { item: 'Vue' }))
  },
})

describe('useElfLocale', () => {
  it('defaults to English outside a provider', () => {
    const w = mount(Probe)
    expect(w.text()).toBe('Remove Vue')
    expect(w.attributes('data-code')).toBe('en')
  })

  it('uses the locale of the nearest ElfConfigProvider and reacts to changes', async () => {
    const code = ref('tr')
    const w = mount(defineComponent({ setup: () => () => h(ConfigProvider, { locale: code.value }, () => h(Probe)) }))
    expect(w.text()).toBe('Vue öğesini kaldır')
    code.value = 'en'
    await w.vm.$nextTick()
    expect(w.text()).toBe('Remove Vue')
  })

  it('has a Turkish message for every English key', () => {
    expect(Object.keys(elfLocaleTr.messages).sort()).toEqual(Object.keys(elfLocaleEn.messages).sort())
  })

  it('fills missing messages of a custom locale from English and falls back for unknown codes', () => {
    const de = defineElfLocale('de', { close: 'Schließen' })
    expect(de.messages.close).toBe('Schließen')
    expect(de.messages.loading).toBe('Loading')
    expect(resolveElfLocale('xx').code).toBe('en')
  })
})
