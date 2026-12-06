/**
 * Renders public/og.png (1200x630) with Playwright Chromium. Not part of the build: run it manually
 * (`bun apps/docs/scripts/generate-og.ts`) when the tagline or brand changes, and commit the PNG.
 */
import { join } from 'node:path'
import { chromium } from 'playwright'

const html = `<!doctype html><html><body style="margin:0;width:1200px;height:630px;background:#000000;color:#f4f2f8;font-family:system-ui,sans-serif;display:flex;flex-direction:column;justify-content:center;padding:0 90px;box-sizing:border-box;position:relative;overflow:hidden">
<div style="position:absolute;right:-120px;top:-140px;width:520px;height:520px;background:radial-gradient(circle,#a78bfa55,transparent 70%)"></div>
<div style="display:flex;align-items:center">
  <svg height="104" viewBox="0 0 546 256" role="img" aria-label="ElfUI"><path transform="rotate(-15 128 128)" fill="#A78BFA" fill-rule="evenodd" d="M12.92 131.20A6 6 0 0 1 12.92 124.80A136 136 0 0 1 243.08 124.80A6 6 0 0 1 243.08 131.20A136 136 0 0 1 12.92 131.20ZM128 80A62 62 0 0 1 128 176A62 62 0 0 1 128 80Z"/><g transform="translate(272 80) scale(.96)"><path fill="#FFFFFF" d="M0 0H58V16H16V42H52V58H16V84H58V100H0ZM72 0H88V100H72ZM110 100V28A28 28 0 0 1 138 0H146V16H138A12 12 0 0 0 126 28V100ZM100 34H144V50H100ZM160 0V62A38 38 0 0 0 236 62V0H220V62A22 22 0 0 1 176 62V0ZM252 0H268V100H252Z"/></g></svg>
</div>
<p style="font-size:46px;line-height:1.2;margin:44px 0 0;max-width:900px;font-weight:600">Accessible, themeable components for Vue 3 and Nuxt 4.</p>
<p style="font-size:28px;margin:28px 0 0;color:#b9b3c9">Reka UI primitives, Tailwind CSS v4, ten themes, shadcn-vue registry and llms.txt.</p>
<div style="position:absolute;left:90px;right:90px;bottom:44px;display:flex;flex-wrap:wrap;gap:10px 18px;font-size:18px;color:#b9b3c9"><span style="display:inline-flex;align-items:center;gap:8px"><span style="display:inline-block;width:16px;height:16px;background:#a78bfa;border-radius:50%"></span>elf</span><span style="display:inline-flex;align-items:center;gap:8px"><span style="display:inline-block;width:16px;height:16px;background:#ffcc00;border-radius:50%"></span>nova</span><span style="display:inline-flex;align-items:center;gap:8px"><span style="display:inline-block;width:16px;height:16px;background:#15803d;border-radius:50%"></span>woodelf</span><span style="display:inline-flex;align-items:center;gap:8px"><span style="display:inline-block;width:16px;height:16px;background:#fafafa;border-radius:50%"></span>darkelf</span><span style="display:inline-flex;align-items:center;gap:8px"><span style="display:inline-block;width:16px;height:16px;background:#1d4ed8;border-radius:50%"></span>seaelf</span><span style="display:inline-flex;align-items:center;gap:8px"><span style="display:inline-block;width:16px;height:16px;background:#60a5fa;border-radius:50%"></span>moonelf</span><span style="display:inline-flex;align-items:center;gap:8px"><span style="display:inline-block;width:16px;height:16px;background:#f59e0b;border-radius:50%"></span>sunelf</span><span style="display:inline-flex;align-items:center;gap:8px"><span style="display:inline-block;width:16px;height:16px;background:#7dd3fc;border-radius:50%"></span>snowelf</span><span style="display:inline-flex;align-items:center;gap:8px"><span style="display:inline-block;width:16px;height:16px;background:#e22c2c;border-radius:50%"></span>vampirelf</span><span style="display:inline-flex;align-items:center;gap:8px"><span style="display:inline-block;width:16px;height:16px;background:linear-gradient(135deg,#2dd4bf,#a855f7,#f472b6);border-radius:50%"></span>highelf</span></div>
</body></html>`

const browser = await chromium.launch()
const page = await browser.newPage({ viewport: { width: 1200, height: 630 } })
await page.setContent(html)
await page.screenshot({ path: join(import.meta.dirname, '..', 'public', 'og.png') })
await browser.close()
console.log('wrote apps/docs/public/og.png')
