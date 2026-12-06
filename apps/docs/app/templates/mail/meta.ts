import type { TemplateMeta } from '../types'

export default {
  title: 'Mail inbox',
  description: 'A three-pane inbox: folders with counts, a searchable list with bulk actions, a reading pane with a reply composer and resizable panes.',
  category: 'Productivity',
  components: ['Splitter', 'Checkbox', 'ToggleGroup', 'Textarea', 'Badge', 'Avatar', 'Sheet', 'InputGroup', 'Tooltip', 'Toast'],
  order: 40,
} satisfies TemplateMeta
