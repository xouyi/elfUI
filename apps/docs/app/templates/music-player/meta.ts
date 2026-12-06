import type { TemplateMeta } from '../types'

export default {
  title: 'Music player',
  description: 'A music app with a playlist library, a track table, a now-playing bar with seek and volume, a queue sheet and lyrics.',
  category: 'Media',
  components: ['Avatar', 'Button', 'Dialog', 'ScrollArea', 'Sheet', 'Slider', 'Table', 'Toggle', 'Tooltip'],
  order: 20,
} satisfies TemplateMeta
