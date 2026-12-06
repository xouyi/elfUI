<script setup lang="ts">
import type { DateValue } from '@internationalized/date'
import type { ColumnId, Priority, Task } from './data'
import { parseDate } from '@internationalized/date'
import { Plus } from '@lucide/vue'
import { computed, ref } from 'vue'
import { columns, currentUser, members, priorities } from './data'

const task = defineModel<Task | null>('task', { required: true })
const open = defineModel<boolean>('open', { required: true })

const newItem = ref('')
const newComment = ref('')

const progress = computed(() => {
  const list = task.value?.checklist ?? []
  return list.length ? Math.round((list.filter(i => i.done).length / list.length) * 100) : 0
})

const due = computed<DateValue | null>({
  get: () => (task.value?.due ? parseDate(task.value.due) : null),
  set: (value) => {
    if (task.value && value) task.value.due = value.toString()
  },
})

const assignees = computed<string[]>({
  get: () => task.value?.assignees ?? [],
  set: (value) => {
    if (task.value) task.value.assignees = value
  },
})

const status = computed<string>({
  get: () => task.value?.status ?? 'backlog',
  set: (value) => {
    if (task.value) task.value.status = value as ColumnId
  },
})
const priority = computed<string>({
  get: () => task.value?.priority ?? 'medium',
  set: (value) => {
    if (task.value) task.value.priority = value as Priority
  },
})

function addItem() {
  const text = newItem.value.trim()
  if (!text || !task.value) return
  task.value.checklist.push({ id: `n${Date.now()}`, text, done: false })
  newItem.value = ''
}
function addComment() {
  const body = newComment.value.trim()
  if (!body || !task.value) return
  task.value.comments.push({ id: `m${Date.now()}`, author: currentUser, body, time: 'just now' })
  newComment.value = ''
}
</script>

<template>
  <ElfDialog v-model:open="open">
    <ElfDialogContent class="max-h-[90dvh] overflow-y-auto sm:max-w-2xl">
      <template v-if="task">
        <ElfDialogHeader>
          <ElfDialogTitle>{{ task.id }}: {{ task.title || 'Untitled task' }}</ElfDialogTitle>
          <ElfDialogDescription>Edit the details. Changes are saved as you type.</ElfDialogDescription>
        </ElfDialogHeader>

        <div class="grid gap-5">
          <ElfField label="Title">
            <ElfFieldControl>
              <ElfInput v-model="task.title" />
            </ElfFieldControl>
          </ElfField>
          <ElfField label="Description">
            <ElfFieldControl>
              <ElfTextarea v-model="task.description" :rows="3" />
            </ElfFieldControl>
          </ElfField>

          <div class="grid gap-4 sm:grid-cols-3">
            <div class="grid min-w-0 gap-2">
              <ElfLabel for="task-status">
                Status
              </ElfLabel>
              <ElfSelect v-model="status">
                <ElfSelectTrigger id="task-status">
                  <ElfSelectValue />
                </ElfSelectTrigger>
                <ElfSelectContent>
                  <ElfSelectItem v-for="column in columns" :key="column.id" :value="column.id">
                    {{ column.title }}
                  </ElfSelectItem>
                </ElfSelectContent>
              </ElfSelect>
            </div>
            <div class="grid min-w-0 gap-2">
              <ElfLabel for="task-priority">
                Priority
              </ElfLabel>
              <ElfSelect v-model="priority">
                <ElfSelectTrigger id="task-priority">
                  <ElfSelectValue />
                </ElfSelectTrigger>
                <ElfSelectContent>
                  <ElfSelectItem v-for="item in priorities" :key="item.id" :value="item.id">
                    {{ item.label }}
                  </ElfSelectItem>
                </ElfSelectContent>
              </ElfSelect>
            </div>
            <div class="grid min-w-0 gap-2">
              <p class="text-sm font-medium">
                Due date
              </p>
              <ElfDatePicker v-model="due" aria-label="Due date" class="w-full min-w-0" />
            </div>
          </div>

          <div class="grid min-w-0 gap-2">
            <p class="text-sm font-medium">
              Assignees
            </p>
            <ElfToggleGroup v-model="assignees" type="multiple" variant="outline" size="sm" aria-label="Assignees" class="flex-wrap">
              <ElfToggleGroupItem v-for="member in members" :key="member.id" :value="member.id">
                {{ member.name }}
              </ElfToggleGroupItem>
            </ElfToggleGroup>
          </div>

          <section aria-labelledby="task-checklist" class="grid gap-3">
            <div class="flex items-center justify-between gap-3">
              <h3 id="task-checklist" class="text-sm font-medium">
                Checklist
              </h3>
              <span class="text-xs text-muted-foreground tabular-nums">{{ progress }}%</span>
            </div>
            <ElfProgress :model-value="progress" label="Checklist progress" size="sm" />
            <ul class="grid gap-2">
              <li v-for="item in task.checklist" :key="item.id" class="flex items-center gap-3">
                <ElfCheckbox :id="`item-${item.id}`" v-model="item.done" />
                <ElfLabel :for="`item-${item.id}`" class="font-normal" :class="item.done && 'text-muted-foreground line-through'">
                  {{ item.text }}
                </ElfLabel>
              </li>
            </ul>
            <form class="flex gap-2" @submit.prevent="addItem">
              <ElfInput v-model="newItem" placeholder="Add a checklist item" aria-label="New checklist item" />
              <ElfButton type="submit" variant="outline">
                <Plus aria-hidden="true" /> Add
              </ElfButton>
            </form>
          </section>

          <section aria-labelledby="task-comments" class="grid gap-3">
            <h3 id="task-comments" class="text-sm font-medium">
              Comments ({{ task.comments.length }})
            </h3>
            <ul class="grid gap-3">
              <li v-for="comment in task.comments" :key="comment.id" class="flex gap-3">
                <ElfAvatar size="sm">
                  <ElfAvatarFallback :name="comment.author" />
                </ElfAvatar>
                <div class="grid min-w-0 gap-0.5 text-sm">
                  <p>
                    <span class="font-medium">{{ comment.author }}</span>
                    <span class="ml-2 text-xs text-muted-foreground">{{ comment.time }}</span>
                  </p>
                  <p class="text-pretty">
                    {{ comment.body }}
                  </p>
                </div>
              </li>
            </ul>
            <form class="grid gap-2" @submit.prevent="addComment">
              <ElfTextarea v-model="newComment" :rows="2" placeholder="Write a comment" aria-label="New comment" />
              <ElfButton type="submit" size="sm" class="w-fit" :disabled="!newComment.trim()">
                Comment
              </ElfButton>
            </form>
          </section>
        </div>
      </template>
      <template v-else>
        <ElfDialogTitle>Task</ElfDialogTitle>
      </template>
    </ElfDialogContent>
  </ElfDialog>
</template>
