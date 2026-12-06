import type { TemplateMeta } from '../types'

export default {
  title: 'Admin dashboard',
  description: 'An admin panel with a collapsible sidebar, KPI cards, charts, a sortable orders table and a users view with a validated sheet form.',
  category: 'Application',
  components: ['Sidebar', 'StatCard', 'AreaChart', 'BarChart', 'DonutChart', 'DataTable', 'Timeline', 'Sheet', 'AlertDialog', 'DropdownMenu', 'Popover', 'ThemeSwitcher', 'ToggleGroup', 'Field', 'Select', 'Switch', 'Breadcrumb', 'Toast'],
  order: 10,
} satisfies TemplateMeta
