import { describe, expect, it } from 'vitest'
import { renderMarkdown } from '../../src/components/markdown'

// DOMPurify needs a real DOM, so the sanitization of raw HTML (`html: true`) is verified here, in a real browser.
function parse(html: string) {
  const root = document.createElement('div')
  root.innerHTML = html
  return root
}

const hostile = [
  ['script tag', '<script>alert(1)</script>hello'],
  ['inline script', 'a <script>alert(1)</script> b'],
  ['img onerror', '<img src="x" onerror="alert(1)">'],
  ['svg onload', '<svg onload="alert(1)"><script>alert(1)</script></svg>'],
  ['javascript link', '<a href="javascript:alert(1)">x</a>'],
  ['entity javascript link', '<a href="jav&#x09;ascript:alert(1)">x</a>'],
  ['iframe', '<iframe src="https://evil.example"></iframe>'],
  ['object and embed', '<object data="x"></object><embed src="x">'],
  ['style tag', '<style>body{display:none}</style>x'],
  ['style attribute', '<p style="position:fixed;inset:0">x</p>'],
  ['form', '<form action="https://evil.example"><input name="p"><button>Go</button></form>'],
  ['onclick', '<p onclick="alert(1)">x</p>'],
  ['math namespace trick', '<math><mtext><table><mglyph><style><img src=x onerror=alert(1)>'],
  ['markdown javascript link', '[x](javascript:alert(1))'],
  ['markdown image onerror', '![x" onerror="alert(1)](https://a.example/x.png)'],
] as const

describe('ElfMarkdown sanitization in a real browser (html: true)', () => {
  it.each(hostile)('removes %s', async (_name, source) => {
    const out = await renderMarkdown(source, { html: true })
    const root = parse(out)
    expect(root.querySelector('script, iframe, style, object, embed, form, svg, math')).toBeNull()
    for (const el of root.querySelectorAll('*')) {
      for (const attr of el.getAttributeNames()) {
        expect(attr.startsWith('on')).toBe(false)
        expect(attr).not.toBe('style')
      }
      expect(el.getAttribute('href') ?? '').not.toMatch(/^\s*javascript:/i)
    }
  })

  it('keeps harmless HTML', async () => {
    const root = parse(await renderMarkdown('<b>bold</b> and <em>emphasis</em>\n\n<details><summary>More</summary>text</details>', { html: true }))
    expect(root.querySelector('b')!.textContent).toBe('bold')
    expect(root.querySelector('details summary')!.textContent).toBe('More')
  })

  it('hardens raw links: external get rel and target, local lose target', async () => {
    const root = parse(await renderMarkdown('<a href="https://example.com" target="_self">x</a> <a href="/y" target="_blank">y</a> <img src="/a.png" alt="">', { html: true }))
    const [external, local] = [...root.querySelectorAll('a')]
    expect(external!.getAttribute('rel')).toBe('noopener noreferrer')
    expect(external!.getAttribute('target')).toBe('_blank')
    expect(local!.getAttribute('target')).toBeNull()
    expect(root.querySelector('img')!.getAttribute('loading')).toBe('lazy')
  })

  it('does not execute injected handlers', async () => {
    const w = window as unknown as Record<string, unknown>
    w.__elfXss = undefined
    const host = document.createElement('div')
    document.body.append(host)
    host.innerHTML = await renderMarkdown('<img src="data:image/gif;base64,R0lGODlhAQABAAAAACH5BAEKAAEALAAAAAABAAEAAAICTAEAOw==" onerror="window.__elfXss = 1" onload="window.__elfXss = 1">', { html: true })
    await new Promise(r => setTimeout(r, 100))
    host.remove()
    expect(w.__elfXss).toBeUndefined()
  })

  it('shows raw HTML as text when html is off', async () => {
    const out = await renderMarkdown('<script>alert(1)</script>')
    expect(parse(out).querySelector('script')).toBeNull()
    expect(out).toContain('&lt;script&gt;')
  })
})
