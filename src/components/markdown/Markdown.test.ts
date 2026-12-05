import { flushPromises, mount } from '@vue/test-utils'
import { afterEach, describe, expect, it } from 'vitest'
import { Markdown, renderMarkdown } from '.'

let wrapper: ReturnType<typeof mount> | undefined
afterEach(() => {
  wrapper?.unmount()
  wrapper = undefined
  document.body.innerHTML = ''
})

async function rendered(props: { source: string, html?: boolean, codeBlock?: boolean, glass?: boolean }) {
  wrapper = mount(Markdown, { props, attachTo: document.body })
  await expect.poll(() => wrapper!.find('[data-slot="markdown-html"]').exists()).toBe(true)
  await flushPromises()
  return wrapper
}

describe('renderMarkdown sanitization', () => {
  const hostile = [
    ['script tag', '<script>alert(1)</script>hello'],
    ['inline script', 'a <script>alert(1)</script> b'],
    ['img onerror', '<img src="x" onerror="alert(1)">'],
    ['svg onload', '<svg onload="alert(1)"></svg>'],
    ['javascript link html', '<a href="javascript:alert(1)">x</a>'],
    ['style tag', '<style>body{display:none}</style>x'],
    ['javascript link markdown', '[x](javascript:alert(1))'],
    ['entity-encoded javascript link', '[x](jav&#x61;script:alert(1))'],
    ['mixed-case javascript link', '[x](JaVaScRiPt:alert(1))'],
    ['image onerror via alt', '![x" onerror="alert(1)](https://a.example/x.png)'],
    ['data html link', '[x](data:text/html;base64,PHNjcmlwdD5hbGVydCgxKTwvc2NyaXB0Pg==)'],
    ['vbscript link', '[x](vbscript:msgbox(1))'],
  ] as const

  // DOMPurify needs a real DOM: the html: true cases run in tests/browser/markdown.test.ts (happy-dom is not a supported DOMPurify target).
  for (const html of [false]) {
    it.each(hostile)(`strips %s (html: ${html})`, async (_name, source) => {
      const out = await renderMarkdown(source, { html })
      const root = document.createElement('div')
      root.innerHTML = out
      expect(root.querySelector('script, iframe, style, svg')).toBeNull()
      for (const el of root.querySelectorAll('*')) {
        for (const attr of el.getAttributeNames()) expect(attr.startsWith('on')).toBe(false)
        for (const url of [el.getAttribute('href'), el.getAttribute('src')]) expect(url ?? '').not.toMatch(/^\s*(?:javascript|vbscript|data:text)/i)
      }
    })
  }

  it('escapes raw HTML by default', async () => {
    const out = await renderMarkdown('<b>bold</b>')
    expect(out).toContain('&lt;b&gt;')
    expect(out).not.toContain('<b>')
  })

  it('uses a custom sanitizer', async () => {
    const out = await renderMarkdown('<b>x</b>', { html: true, sanitize: html => html.replace(/b>/g, 'i>') })
    expect(out).toContain('<i>x</i>')
  })

  it('hardens external links and images', async () => {
    const out = await renderMarkdown('[a](https://example.com) [b](/local) ![c](https://example.com/c.png)')
    const root = document.createElement('div')
    root.innerHTML = out
    const [external, local] = [...root.querySelectorAll('a')]
    expect(external!.getAttribute('rel')).toBe('noopener noreferrer')
    expect(external!.getAttribute('target')).toBe('_blank')
    expect(local!.getAttribute('rel')).toBeNull()
    expect(root.querySelector('img')!.getAttribute('loading')).toBe('lazy')
  })
})

describe('renderMarkdown features', () => {
  it('renders task lists as disabled checkboxes inside a label', async () => {
    const root = document.createElement('div')
    root.innerHTML = await renderMarkdown('- [x] done\n- [ ] todo')
    const boxes = [...root.querySelectorAll<HTMLInputElement>('input[type=checkbox]')]
    expect(boxes.map(b => [b.checked, b.disabled])).toEqual([[true, true], [false, true]])
    expect(boxes[0]!.closest('label')!.textContent).toContain('done')
    expect(root.querySelector('li')!.className).toContain('task-list-item')
  })

  it('wraps tables in a scroll container', async () => {
    const out = await renderMarkdown('| a | b |\n| - | - |\n| 1 | 2 |')
    expect(out).toContain('<div class="elf-md-table"><table>')
  })
})

describe('Markdown', () => {
  it('shows the plain source first (SSR-safe) then the rendered result', async () => {
    wrapper = mount(Markdown, { props: { source: '# Hello **there**' } })
    expect(wrapper.get('[data-slot="markdown-source"]').text()).toBe('# Hello **there**')
    await expect.poll(() => wrapper!.find('h1').exists()).toBe(true)
    expect(wrapper.get('h1').html()).toContain('<strong>there</strong>')
    expect(wrapper.classes()).toContain('elf-prose')
  })

  it('renders fences through ElfCodeBlock with codeBlock', async () => {
    const w = await rendered({ source: 'Intro\n\n```ts title="a.ts"\nconst a = 1\n```\n\nOutro', codeBlock: true })
    expect(w.find('[data-slot="code-block"]').exists()).toBe(true)
    expect(w.get('[data-slot="code-block-filename"]').text()).toBe('a.ts')
    expect(w.text()).toContain('Intro')
    expect(w.text()).toContain('Outro')
  })

  it('leaves fences as pre elements without codeBlock', async () => {
    const w = await rendered({ source: '```ts\nconst a = 1\n```' })
    expect(w.find('[data-slot="code-block"]').exists()).toBe(false)
    expect(w.find('pre code').exists()).toBe(true)
  })

  it('renders the code slot override', async () => {
    wrapper = mount(Markdown, { props: { source: '```js\nx\n```', codeBlock: true }, slots: { code: '<template #code="{ code }"><i class="custom">{{ code }}</i></template>' }, attachTo: document.body })
    await expect.poll(() => wrapper!.find('.custom').exists()).toBe(true)
  })

  it('applies glass', async () => {
    const w = await rendered({ source: 'x', glass: true })
    expect(w.attributes('data-glass')).toBe('')
  })
})
