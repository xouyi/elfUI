import { mount } from '@vue/test-utils'
import { afterEach, describe, expect, it, vi } from 'vitest'
import { nextTick, h } from 'vue'
import { ConfigProvider } from '../config-provider'
import { fileKey, FileUpload, formatFileSize, matchesAccept } from '.'

let wrapper: ReturnType<typeof mount> | undefined

function file(name: string, size = 10, type = 'text/plain') {
  const f = new File(['x'.repeat(Math.min(size, 20))], name, { type })
  Object.defineProperty(f, 'size', { value: size })
  return f
}

async function pick(w: ReturnType<typeof mount>, files: File[]) {
  const input = w.get('input[type="file"]')
  Object.defineProperty(input.element, 'files', { value: files, configurable: true })
  await input.trigger('change')
}

afterEach(() => {
  wrapper?.unmount()
  wrapper = undefined
  vi.restoreAllMocks()
})

describe('FileUpload helpers', () => {
  it('matches accept tokens like the native input', () => {
    expect(matchesAccept({ name: 'a.PNG', type: 'image/png' }, 'image/*')).toBe(true)
    expect(matchesAccept({ name: 'a.pdf', type: 'application/pdf' }, '.pdf,.docx')).toBe(true)
    expect(matchesAccept({ name: 'a.txt', type: 'text/plain' }, 'image/png')).toBe(false)
    expect(matchesAccept({ name: 'a.txt', type: '' }, undefined)).toBe(true)
  })

  it('formats sizes in the locale', () => {
    expect(formatFileSize(512, 'en')).toBe('512 byte')
    expect(formatFileSize(1536, 'en')).toMatch(/1\.5\s?kB/)
    expect(formatFileSize(1536, 'tr')).toMatch(/1,5/)
    expect(fileKey(file('a.txt'))).toContain('a.txt')
  })
})

describe('FileUpload', () => {
  it('renders the dropzone prompt, the browse button and a hidden input', () => {
    wrapper = mount(FileUpload, { props: { multiple: true, accept: 'image/*', capture: 'environment', name: 'files' } })
    expect(wrapper.text()).toContain('Drop files here or')
    const trigger = wrapper.get('[data-slot="file-upload-trigger"]')
    expect(trigger.text()).toBe('browse')
    expect(trigger.attributes('aria-label')).toBe('Drop files here or browse')
    const input = wrapper.get('input[type="file"]')
    expect(input.attributes('accept')).toBe('image/*')
    expect(input.attributes('capture')).toBe('environment')
    expect(input.attributes('multiple')).toBeDefined()
    expect(input.attributes('hidden')).toBeDefined()
  })

  it('renders the button variant', () => {
    wrapper = mount(FileUpload, { props: { variant: 'button' } })
    expect(wrapper.find('[data-slot="file-upload-dropzone"]').exists()).toBe(false)
    expect(wrapper.get('[data-slot="file-upload-trigger"]').text()).toBe('Choose files')
  })

  it('opens the picker from the browse button', async () => {
    wrapper = mount(FileUpload, { attachTo: document.body })
    const click = vi.spyOn(wrapper.get('input[type="file"]').element as HTMLInputElement, 'click')
    await wrapper.get('[data-slot="file-upload-trigger"]').trigger('click')
    expect(click).toHaveBeenCalled()
  })

  it('adds files, shows name and size and removes them', async () => {
    wrapper = mount(FileUpload, { props: { multiple: true } })
    await pick(wrapper, [file('notes.txt', 1536), file('plan.txt', 20)])
    expect(wrapper.emitted('update:modelValue')![0]![0]).toHaveLength(2)
    const rows = wrapper.findAll('[data-slot="file-upload-item"]')
    expect(rows).toHaveLength(2)
    expect(rows[0]!.get('[data-slot="file-upload-name"]').text()).toBe('notes.txt')
    expect(rows[0]!.get('[data-slot="file-upload-size"]').text()).toMatch(/1\.5/)
    const remove = rows[0]!.get('[data-slot="file-upload-remove"]')
    expect(remove.attributes('aria-label')).toBe('Remove notes.txt')
    await remove.trigger('click')
    expect(wrapper.findAll('[data-slot="file-upload-item"]')).toHaveLength(1)
  })

  it('replaces the file without multiple', async () => {
    wrapper = mount(FileUpload)
    await pick(wrapper, [file('a.txt')])
    await pick(wrapper, [file('b.txt')])
    expect(wrapper.findAll('[data-slot="file-upload-name"]').map(n => n.text())).toEqual(['b.txt'])
  })

  it('rejects files that are too large, of the wrong type or over the limit with visible messages', async () => {
    wrapper = mount(FileUpload, { props: { multiple: true, accept: '.txt', maxSize: 1024, maxFiles: 2 } })
    await pick(wrapper, [file('ok.txt', 10), file('big.txt', 4096), file('pic.png', 10, 'image/png'), file('two.txt', 10), file('three.txt', 10)])
    const messages = wrapper.get('[data-slot="file-upload-messages"]')
    expect(messages.attributes('aria-live')).toBe('polite')
    expect(messages.text()).toContain('big.txt is larger than 1 kB')
    expect(messages.text()).toContain('pic.png is not an allowed file type')
    expect(messages.text()).toContain('You can add at most 2 files')
    const rejections = wrapper.emitted('reject')![0]![0] as { reason: string }[]
    expect(rejections.map(r => r.reason).sort()).toEqual(['count', 'size', 'type'])
    expect(wrapper.findAll('[data-slot="file-upload-item"]')).toHaveLength(2)
  })

  it('ignores files while disabled and keeps the browse button disabled', async () => {
    wrapper = mount(FileUpload, { props: { disabled: true } })
    expect(wrapper.get('[data-slot="file-upload-trigger"]').attributes('disabled')).toBeDefined()
    await pick(wrapper, [file('a.txt')])
    expect(wrapper.emitted('update:modelValue')).toBeUndefined()
  })

  it('marks the dropzone while dragging and adds dropped files', async () => {
    wrapper = mount(FileUpload, { props: { multiple: true } })
    const zone = wrapper.get('[data-slot="file-upload-dropzone"]')
    await zone.trigger('dragover')
    expect(zone.attributes('data-dragging')).toBeDefined()
    await zone.trigger('drop', { dataTransfer: { files: [file('drop.txt')] } })
    expect(zone.attributes('data-dragging')).toBeUndefined()
    expect(wrapper.get('[data-slot="file-upload-name"]').text()).toBe('drop.txt')
  })

  it('shows progress per file and revokes thumbnail URLs on unmount', async () => {
    const create = vi.fn(() => 'blob:fake')
    const revoke = vi.fn()
    URL.createObjectURL = create
    URL.revokeObjectURL = revoke
    wrapper = mount(FileUpload, { props: { multiple: true, progress: { 'a.png': 40 } } })
    await pick(wrapper, [file('a.png', 10, 'image/png'), file('b.txt')])
    expect(wrapper.get('img').attributes('src')).toBe('blob:fake')
    expect(create).toHaveBeenCalledTimes(1)
    const bars = wrapper.findAll('[role="progressbar"]')
    expect(bars).toHaveLength(1)
    expect(bars[0]!.attributes('aria-valuenow')).toBe('40')
    await nextTick()
    wrapper.unmount()
    wrapper = undefined
    expect(revoke).toHaveBeenCalledWith('blob:fake')
  })

  it('takes texts from the locale and lets props win', () => {
    wrapper = mount(ConfigProvider, { props: { locale: 'tr' }, slots: { default: () => [h(FileUpload), h(FileUpload, { browseLabel: 'seç' })] } })
    expect(wrapper.text()).toContain('Dosyaları buraya bırakın veya')
    expect(wrapper.findAll('[data-slot="file-upload-trigger"]').map(b => b.text())).toEqual(['göz atın', 'seç'])
  })

  it('merges glass onto the dropzone', () => {
    wrapper = mount(FileUpload, { props: { glass: true } })
    expect(wrapper.get('[data-slot="file-upload-dropzone"]').attributes('data-glass')).toBeDefined()
  })
})
