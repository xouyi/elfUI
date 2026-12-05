import { afterEach, describe, expect, it } from 'vitest'
import CodeBlockGlass from '../../src/components/code-block/examples/Glass.vue'
import CodeBlockHighlight from '../../src/components/code-block/examples/Highlight.vue'
import CodeBlockTabs from '../../src/components/code-block/examples/Tabs.vue'
import MarkdownCodeFences from '../../src/components/markdown/examples/CodeFences.vue'
import { axeViolations, mountComponent, setTheme, themes } from './support'

// The generic example suite mounts before Shiki has loaded. This one waits for the highlighted state, so the token
// colours (mapped to theme tokens in styles.css) are checked for contrast in all ten themes.
let unmount: (() => void) | undefined
afterEach(() => {
  unmount?.()
  unmount = undefined
})

describe.each(themes)('highlighted code in the %s theme', (theme) => {
  it.each([
    ['Highlight', CodeBlockHighlight],
    ['Tabs', CodeBlockTabs],
    ['Glass', CodeBlockGlass],
    ['Markdown code fences', MarkdownCodeFences],
  ] as const)('%s has no axe violations once highlighted', async (_name, component) => {
    setTheme(theme)
    const mounted = await mountComponent(component)
    unmount = mounted.unmount
    await expect.poll(() => mounted.el.querySelectorAll('[data-slot="code-block"]:not([data-highlighted])').length, { timeout: 10000 }).toBe(0)
    expect(await axeViolations(document)).toEqual([])
  })
})
