import type { TemplateMeta } from '../types'

export default {
  title: 'Team chat',
  description: 'A team chat with channels, direct messages, unread badges, presence, reactions, replies, a composer and a command search.',
  category: 'Productivity',
  components: ['Avatar', 'Badge', 'Button', 'Command', 'Kbd', 'Popover', 'Separator', 'Sheet', 'Textarea', 'Toggle'],
  order: 30,
} satisfies TemplateMeta
