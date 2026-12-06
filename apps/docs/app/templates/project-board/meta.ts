import type { TemplateMeta } from '../types'

export default {
  title: 'Project board',
  description: 'A kanban board with keyboard-accessible moves, a task dialog with checklist and due date, filters and a table view.',
  category: 'Productivity',
  components: ['Dialog', 'DropdownMenu', 'DatePicker', 'Progress', 'DataTable', 'ToggleGroup', 'Select', 'Checkbox', 'Avatar', 'Badge', 'Textarea'],
  order: 30,
} satisfies TemplateMeta
