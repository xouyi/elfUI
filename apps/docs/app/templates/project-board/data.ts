export type ColumnId = 'backlog' | 'todo' | 'progress' | 'done'
export type Priority = 'low' | 'medium' | 'high' | 'urgent'

export interface Member { id: string, name: string }
export interface ChecklistItem { id: string, text: string, done: boolean }
export interface Comment { id: string, author: string, body: string, time: string }
export interface Task {
  id: string
  title: string
  description: string
  status: ColumnId
  priority: Priority
  labels: string[]
  assignees: string[]
  /** ISO date, `YYYY-MM-DD`. */
  due: string
  checklist: ChecklistItem[]
  comments: Comment[]
}

export const columns: { id: ColumnId, title: string }[] = [
  { id: 'backlog', title: 'Backlog' },
  { id: 'todo', title: 'To do' },
  { id: 'progress', title: 'In progress' },
  { id: 'done', title: 'Done' },
]

export const members: Member[] = [
  { id: 'ada', name: 'Ada Lindqvist' },
  { id: 'ben', name: 'Ben Okafor' },
  { id: 'chen', name: 'Chen Wei' },
  { id: 'dana', name: 'Dana Ruiz' },
  { id: 'eli', name: 'Eli Brandt' },
]

export const currentUser = 'Dana Ruiz'

export const labels = ['Design', 'Frontend', 'Backend', 'Bug', 'Research']

export const priorities: { id: Priority, label: string, variant: 'secondary' | 'info' | 'warning' | 'destructive' }[] = [
  { id: 'low', label: 'Low', variant: 'secondary' },
  { id: 'medium', label: 'Medium', variant: 'info' },
  { id: 'high', label: 'High', variant: 'warning' },
  { id: 'urgent', label: 'Urgent', variant: 'destructive' },
]

export const today = '2026-12-06'

export function memberName(id: string): string {
  return members.find(m => m.id === id)?.name ?? id
}

const dateFormat = new Intl.DateTimeFormat('en-US', { month: 'short', day: 'numeric', timeZone: 'UTC' })
export function formatDue(iso: string): string {
  return dateFormat.format(new Date(`${iso}T00:00:00Z`))
}

function items(texts: string[], done: boolean[]): ChecklistItem[] {
  return texts.map((text, index) => ({ id: `c${index}-${text.length}`, text, done: done[index] ?? false }))
}

export function createTasks(): Task[] {
  return [
    {
      id: 'T-101',
      title: 'Define onboarding flow',
      description: 'Map the first-run experience from install to the first synced project. Cover empty states and the permission prompts.',
      status: 'backlog',
      priority: 'medium',
      labels: ['Research', 'Design'],
      assignees: ['ada'],
      due: '2026-12-22',
      checklist: items(['Interview five new users', 'Draft flow diagram', 'Review with the team'], [true, false, false]),
      comments: [{ id: 'k1', author: 'Ada Lindqvist', body: 'Starting with the interview notes from last sprint.', time: '2 days ago' }],
    },
    {
      id: 'T-102',
      title: 'Audit notification settings copy',
      description: 'Rewrite labels and helper text so they are consistent and describe what actually happens.',
      status: 'backlog',
      priority: 'low',
      labels: ['Design'],
      assignees: ['eli'],
      due: '2026-12-30',
      checklist: [],
      comments: [],
    },
    {
      id: 'T-103',
      title: 'Add offline cache for project list',
      description: 'Keep the last fetched list available when the device is offline and refresh it in the background.',
      status: 'backlog',
      priority: 'high',
      labels: ['Backend', 'Frontend'],
      assignees: ['ben', 'chen'],
      due: '2026-12-18',
      checklist: items(['Choose storage layer', 'Write cache module', 'Handle stale data'], [false, false, false]),
      comments: [],
    },
    {
      id: 'T-104',
      title: 'Design the settings page',
      description: 'High fidelity mockups for account, notification and billing settings, including mobile layouts.',
      status: 'todo',
      priority: 'medium',
      labels: ['Design'],
      assignees: ['ada', 'dana'],
      due: '2026-12-10',
      checklist: items(['Account section', 'Notifications section', 'Billing section'], [true, false, false]),
      comments: [],
    },
    {
      id: 'T-105',
      title: 'Fix crash when sharing an empty project',
      description: 'Sharing a project with no tasks throws on the share sheet. Reproduced on two devices.',
      status: 'todo',
      priority: 'urgent',
      labels: ['Bug', 'Frontend'],
      assignees: ['chen'],
      due: '2026-12-05',
      checklist: items(['Reproduce with a test', 'Guard the empty case', 'Add regression test'], [true, false, false]),
      comments: [{ id: 'k2', author: 'Chen Wei', body: 'Stack trace points at the serializer. Looking now.', time: '5 hours ago' }],
    },
    {
      id: 'T-106',
      title: 'Write API docs for webhooks',
      description: 'Document event types, retry behaviour and signature verification with a worked example.',
      status: 'todo',
      priority: 'low',
      labels: ['Backend'],
      assignees: ['ben'],
      due: '2026-12-16',
      checklist: [],
      comments: [],
    },
    {
      id: 'T-107',
      title: 'Build the activity feed',
      description: 'A chronological feed of project changes with filters for people and event type.',
      status: 'progress',
      priority: 'high',
      labels: ['Frontend'],
      assignees: ['dana', 'eli'],
      due: '2026-12-09',
      checklist: items(['Feed list component', 'Filter bar', 'Empty and loading states', 'Pagination'], [true, true, false, false]),
      comments: [
        { id: 'k3', author: 'Eli Brandt', body: 'List and filters are in. Pagination next.', time: 'yesterday' },
        { id: 'k4', author: 'Dana Ruiz', body: 'Looks good. Remember the loading skeletons.', time: '3 hours ago' },
      ],
    },
    {
      id: 'T-108',
      title: 'Migrate search to the new index',
      description: 'Move task search to the new index and backfill existing data without downtime.',
      status: 'progress',
      priority: 'urgent',
      labels: ['Backend'],
      assignees: ['ben'],
      due: '2026-12-08',
      checklist: items(['Create index', 'Backfill data', 'Switch reads', 'Remove old index'], [true, true, false, false]),
      comments: [],
    },
    {
      id: 'T-109',
      title: 'Usability test round two',
      description: 'Run six moderated sessions on the new navigation and summarise the findings.',
      status: 'progress',
      priority: 'medium',
      labels: ['Research'],
      assignees: ['ada'],
      due: '2026-12-12',
      checklist: items(['Recruit participants', 'Run sessions', 'Summarise findings'], [true, false, false]),
      comments: [],
    },
    {
      id: 'T-110',
      title: 'Set up error tracking',
      description: 'Capture unhandled errors with release tags and route high severity ones to the on-call channel.',
      status: 'done',
      priority: 'high',
      labels: ['Backend'],
      assignees: ['chen'],
      due: '2026-12-02',
      checklist: items(['Add the SDK', 'Tag releases', 'Alert rules'], [true, true, true]),
      comments: [],
    },
    {
      id: 'T-111',
      title: 'Refresh the colour palette',
      description: 'Update the product palette and verify contrast on every surface.',
      status: 'done',
      priority: 'medium',
      labels: ['Design'],
      assignees: ['eli', 'ada'],
      due: '2026-11-28',
      checklist: items(['Pick new tokens', 'Check contrast'], [true, true]),
      comments: [],
    },
    {
      id: 'T-112',
      title: 'Fix duplicate emails on invite',
      description: 'Inviting a person twice sent two emails. Deduplicate invitations by address.',
      status: 'done',
      priority: 'low',
      labels: ['Bug', 'Backend'],
      assignees: ['ben'],
      due: '2026-11-30',
      checklist: [],
      comments: [],
    },
  ]
}
