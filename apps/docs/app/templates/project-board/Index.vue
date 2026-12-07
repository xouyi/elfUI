<script setup lang="ts">
import type { ColumnId, Task } from './data'
import { createDataTableColumnHelper } from '@xouyi/elfui'
import { LayoutGrid, List, Plus } from '@lucide/vue'
import { computed, ref } from 'vue'
import { columns, createTasks, formatDue, labels, memberName, members, priorities, today } from './data'
import TaskCard from './TaskCard.vue'
import TaskDialog from './TaskDialog.vue'

const tasks = ref<Task[]>(createTasks())
const view = ref('board')
const assignee = ref('all')
const label = ref('all')
const selectedId = ref<string | null>(null)
const dialogOpen = computed({
  get: () => selectedId.value !== null,
  set: (value) => {
    if (!value) selectedId.value = null
  },
})
const selected = computed({
  get: () => tasks.value.find(t => t.id === selectedId.value) ?? null,
  set: () => {},
})
const announcement = ref('')

const visible = computed(() =>
  tasks.value.filter(t =>
    (assignee.value === 'all' || t.assignees.includes(assignee.value))
    && (label.value === 'all' || t.labels.includes(label.value)),
  ),
)
const filtered = computed(() => assignee.value !== 'all' || label.value !== 'all')
function clearFilters() {
  assignee.value = 'all'
  label.value = 'all'
}
const byColumn = computed(() =>
  Object.fromEntries(columns.map(c => [c.id, visible.value.filter(t => t.status === c.id)])) as Record<ColumnId, Task[]>,
)

function move(task: Task, column: ColumnId) {
  task.status = column
  const title = columns.find(c => c.id === column)!.title
  announcement.value = `${task.title} moved to ${title}`
  toast(`Moved to ${title}`, { description: task.title })
}

function addTask() {
  const task: Task = {
    id: `T-${100 + tasks.value.length + 1}`,
    title: 'New task',
    description: '',
    status: 'backlog',
    priority: 'medium',
    labels: [],
    assignees: [],
    due: today,
    checklist: [],
    comments: [],
  }
  tasks.value.unshift(task)
  selectedId.value = task.id
}

function setView(value: string | undefined) {
  if (value) view.value = value
}

const col = createDataTableColumnHelper<Task>()
const tableColumns = [
  col.accessor('title', { header: 'Task' }),
  col.accessor('status', { header: 'Status' }),
  col.accessor(row => row.assignees.map(memberName).join(', '), { id: 'assignees', header: 'Assignees' }),
  col.accessor('priority', { header: 'Priority' }),
  col.accessor('due', { header: 'Due' }),
]
const priorityOf = (id: string) => priorities.find(p => p.id === id)!
const statusTitle = (id: string) => columns.find(c => c.id === id)?.title ?? id
</script>

<template>
  <div class="min-h-dvh bg-background pb-24 text-foreground">
    <header class="border-b">
      <div class="mx-auto flex max-w-[96rem] flex-wrap items-center gap-x-6 gap-y-3 px-4 py-4 sm:px-6">
        <div class="grid gap-0.5">
          <p class="text-xs font-medium text-muted-foreground">
            Sprint 24 &middot; Dec 1 to Dec 14
          </p>
          <h1 class="text-2xl font-semibold tracking-tight">
            Aurora mobile app
          </h1>
        </div>
        <ElfAvatarGroup aria-label="Project members" class="ml-auto">
          <ElfAvatar v-for="member in members" :key="member.id">
            <ElfAvatarFallback :name="member.name" />
          </ElfAvatar>
        </ElfAvatarGroup>
        <ElfButton @click="addTask">
          <Plus aria-hidden="true" /> New task
        </ElfButton>
      </div>
    </header>

    <main class="mx-auto grid max-w-[96rem] grid-cols-[minmax(0,1fr)] gap-5 px-4 py-6 sm:px-6">
      <div class="flex flex-wrap items-end gap-3">
        <div class="grid gap-1.5">
          <ElfLabel for="filter-assignee">
            Assignee
          </ElfLabel>
          <ElfSelect v-model="assignee">
            <ElfSelectTrigger id="filter-assignee" class="w-44">
              <ElfSelectValue />
            </ElfSelectTrigger>
            <ElfSelectContent>
              <ElfSelectItem value="all">
                Everyone
              </ElfSelectItem>
              <ElfSelectItem v-for="member in members" :key="member.id" :value="member.id">
                {{ member.name }}
              </ElfSelectItem>
            </ElfSelectContent>
          </ElfSelect>
        </div>
        <div class="grid gap-1.5">
          <ElfLabel for="filter-label">
            Label
          </ElfLabel>
          <ElfSelect v-model="label">
            <ElfSelectTrigger id="filter-label" class="w-40">
              <ElfSelectValue />
            </ElfSelectTrigger>
            <ElfSelectContent>
              <ElfSelectItem value="all">
                All labels
              </ElfSelectItem>
              <ElfSelectItem v-for="item in labels" :key="item" :value="item">
                {{ item }}
              </ElfSelectItem>
            </ElfSelectContent>
          </ElfSelect>
        </div>
        <ElfToggleGroup :model-value="view" type="single" variant="outline" aria-label="View" class="ml-auto" @update:model-value="setView($event as string | undefined)">
          <ElfToggleGroupItem value="board">
            <LayoutGrid aria-hidden="true" /> Board
          </ElfToggleGroupItem>
          <ElfToggleGroupItem value="list">
            <List aria-hidden="true" /> List
          </ElfToggleGroupItem>
        </ElfToggleGroup>
      </div>

      <p class="sr-only" role="status">
        {{ announcement }}
      </p>

      <h2 class="sr-only">
        {{ view === 'board' ? 'Board' : 'Task list' }}
      </h2>

      <div v-if="view === 'board'" class="relative -mx-4 overflow-x-auto px-4 pb-2 sm:mx-0 sm:px-0">
        <ul class="grid auto-cols-[17.5rem] grid-flow-col gap-4 xl:auto-cols-fr">
          <li v-for="column in columns" :key="column.id" class="min-w-0">
            <section :aria-labelledby="`col-${column.id}`" class="grid content-start gap-3 rounded-lg bg-muted/40 p-3">
              <div class="flex items-center justify-between px-1">
                <h3 :id="`col-${column.id}`" class="text-sm font-semibold">
                  {{ column.title }}
                </h3>
                <ElfBadge variant="secondary">
                  {{ byColumn[column.id].length }}
                </ElfBadge>
              </div>
              <ul class="grid gap-3">
                <li v-for="task in byColumn[column.id]" :key="task.id">
                  <TaskCard :task="task" @open="selectedId = task.id" @move="move(task, $event)" />
                </li>
                <li v-if="!byColumn[column.id].length" class="grid justify-items-center gap-2 rounded-md border border-dashed p-4 text-center text-sm text-muted-foreground">
                  <template v-if="filtered">
                    No {{ column.title.toLowerCase() }} tasks match the filters.
                    <ElfButton variant="underline" size="sm" class="h-auto p-0" @click="clearFilters">
                      Clear filters
                    </ElfButton>
                  </template>
                  <template v-else>
                    Nothing in {{ column.title }}. Move a task here from its menu.
                  </template>
                </li>
              </ul>
            </section>
          </li>
        </ul>
      </div>

      <ElfDataTable
        v-else
        caption="All tasks"
        caption-hidden
        :columns="tableColumns"
        :data="visible"
        row-key="id"
        paginated
        :page-size="8"
      >
        <template #cell-title="{ row }">
          <button
            type="button"
            class="rounded-sm text-left font-medium underline decoration-1 underline-offset-4 outline-none hover:decoration-2 focus-visible:ring-3 focus-visible:ring-ring/50"
            @click="selectedId = (row as { original: Task }).original.id"
          >
            {{ (row as { original: Task }).original.title }}
          </button>
        </template>
        <template #cell-status="{ value }">
          {{ statusTitle(value as string) }}
        </template>
        <template #cell-priority="{ value }">
          <ElfBadge :variant="priorityOf(value as string).variant">
            {{ priorityOf(value as string).label }}
          </ElfBadge>
        </template>
        <template #cell-due="{ value }">
          {{ formatDue(value as string) }}
        </template>
        <template #empty>
          <ElfEmpty class="border-0">
            <ElfEmptyHeader>
              <ElfEmptyTitle>No tasks match the filters</ElfEmptyTitle>
              <ElfEmptyDescription>No task has this assignee and this label together.</ElfEmptyDescription>
            </ElfEmptyHeader>
            <ElfEmptyContent>
              <ElfButton variant="outline" size="sm" @click="clearFilters">
                Clear filters
              </ElfButton>
            </ElfEmptyContent>
          </ElfEmpty>
        </template>
      </ElfDataTable>
    </main>

    <TaskDialog v-model:task="selected" v-model:open="dialogOpen" />
  </div>
</template>
