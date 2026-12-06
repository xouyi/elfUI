import type { TemplateMeta } from '../types'

export default {
  title: 'Admin dashboard',
  description: 'An admin console built around one question, which orders need action now: an action queue, a sortable orders table, the month in figures with named periods, and a users view with a validated sheet form.',
  category: 'Application',
  components: ['Sidebar', 'StatCard', 'Empty', 'AreaChart', 'BarChart', 'DataTable', 'Timeline', 'Sheet', 'AlertDialog', 'DropdownMenu', 'Popover', 'ThemeSwitcher', 'ToggleGroup', 'Field', 'Select', 'Switch', 'Breadcrumb', 'Toast'],
  order: 10,
} satisfies TemplateMeta
