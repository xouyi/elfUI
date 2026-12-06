import type { Component } from 'vue'
import type { TemplateMeta } from '~/templates/types'

export interface TemplateEntry extends TemplateMeta {
  slug: string
  load: () => Promise<Component>
}

const metas = import.meta.glob<{ default: TemplateMeta }>('../templates/*/meta.ts', { eager: true })
const screens = import.meta.glob<Component>('../templates/*/Index.vue', { import: 'default' })

const entries: TemplateEntry[] = Object.entries(metas)
  .map(([path, mod]) => {
    const slug = path.match(/templates\/([^/]+)\/meta\.ts$/)![1]!
    const load = screens[`../templates/${slug}/Index.vue`]
    if (!load) throw new Error(`Template "${slug}" has a meta.ts but no Index.vue`)
    return { ...mod.default, slug, load }
  })
  .sort((a, b) => a.order - b.order || a.title.localeCompare(b.title))

/** Every example screen in app/templates, sorted for the gallery. */
export function useTemplates() {
  return {
    templates: entries,
    find: (slug: string) => entries.find(t => t.slug === slug),
  }
}
