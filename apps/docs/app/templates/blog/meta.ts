import type { TemplateMeta } from '../types'

export default {
  title: 'Blog and article reader',
  description: 'An article list with search and categories, and a reader with rendered Markdown, a reading progress bar and a table of contents.',
  category: 'Marketing',
  components: ['Markdown', 'CodeBlock', 'Progress', 'HoverCard', 'ToggleGroup', 'Avatar', 'Card', 'Badge', 'Toast'],
  order: 40,
} satisfies TemplateMeta
