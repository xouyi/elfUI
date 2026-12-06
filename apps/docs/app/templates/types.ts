/**
 * Metadata of one example screen under app/templates/<slug>/. Each template folder has a `meta.ts` that default-exports a
 * `TemplateMeta` and an `Index.vue` that renders the full screen. The gallery (/examples) and the full-screen route
 * (/examples/<slug>) discover templates with import.meta.glob, so adding a folder is all it takes.
 */
export interface TemplateMeta {
  /** Card and page title, for example `Admin dashboard`. */
  title: string
  /** One sentence for the gallery card. */
  description: string
  /** Gallery group. */
  category: 'Application' | 'Media' | 'Commerce' | 'Marketing' | 'Productivity' | 'Authentication'
  /** ElfUI components the screen uses (names without the Elf prefix), shown on the card. */
  components: string[]
  /** Sort order inside the gallery (lower first). */
  order: number
}
