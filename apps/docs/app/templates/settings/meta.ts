import type { TemplateMeta } from '../types'

export default {
  title: 'Account settings',
  description: 'Settings with vertical navigation: profile with avatar upload, account security, notification switches, theme picker, billing and a danger zone.',
  category: 'Application',
  components: ['Tabs', 'FileUpload', 'Field', 'Input', 'Switch', 'RadioGroup', 'Table', 'Card', 'AlertDialog', 'Avatar', 'Badge', 'Toast'],
  order: 30,
} satisfies TemplateMeta
