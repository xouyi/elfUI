<script setup lang="ts">
import type { ColumnId, Task } from './data'
import { CalendarDays, CheckSquare, MoveRight } from '@lucide/vue'
import { computed } from 'vue'
import { columns, formatDue, memberName, priorities, today } from './data'

const props = defineProps<{ task: Task }>()
const emit = defineEmits<{ open: [], move: [column: ColumnId] }>()

const priority = computed(() => priorities.find(p => p.id === props.task.priority)!)
const done = computed(() => props.task.checklist.filter(item => item.done).length)
const overdue = computed(() => props.task.status !== 'done' && props.task.due < today)
const targets = computed(() => columns.filter(column => column.id !== props.task.status))
</script>

<template>
  <ElfCard class="gap-3 py-4">
    <ElfCardContent class="grid gap-3 px-4">
      <div class="flex flex-wrap items-center gap-1.5">
        <ElfBadge v-for="label in task.labels" :key="label" variant="outline">
          {{ label }}
        </ElfBadge>
        <ElfBadge :variant="priority.variant" class="ml-auto">
          {{ priority.label }}
        </ElfBadge>
      </div>
      <h3 class="text-sm leading-snug font-medium">
        <button
          type="button"
          class="rounded-sm text-left underline decoration-1 underline-offset-4 outline-none hover:decoration-2 focus-visible:ring-3 focus-visible:ring-ring/50"
          @click="emit('open')"
        >
          {{ task.title }}
        </button>
      </h3>
      <div class="flex flex-wrap items-center gap-x-3 gap-y-1 text-xs text-muted-foreground">
        <span class="flex items-center gap-1" :class="overdue && 'font-medium text-destructive-text'">
          <CalendarDays class="size-3.5" aria-hidden="true" />
          <span class="sr-only">Due </span>{{ formatDue(task.due) }}<span v-if="overdue" class="sr-only"> (overdue)</span>
        </span>
        <span v-if="task.checklist.length" class="flex items-center gap-1">
          <CheckSquare class="size-3.5" aria-hidden="true" />
          {{ done }}/{{ task.checklist.length }}<span class="sr-only"> checklist items done</span>
        </span>
      </div>
      <div class="flex items-center justify-between gap-2">
        <ElfAvatarGroup :aria-label="`Assigned to ${task.assignees.map(memberName).join(', ')}`">
          <ElfAvatar v-for="id in task.assignees" :key="id" size="sm">
            <ElfAvatarFallback :name="memberName(id)" />
          </ElfAvatar>
        </ElfAvatarGroup>
        <ElfDropdownMenu>
          <ElfDropdownMenuTrigger as-child>
            <ElfButton variant="ghost" size="sm" :aria-label="`Move ${task.title}`">
              Move <MoveRight aria-hidden="true" />
            </ElfButton>
          </ElfDropdownMenuTrigger>
          <ElfDropdownMenuContent align="end">
            <ElfDropdownMenuLabel>Move to</ElfDropdownMenuLabel>
            <ElfDropdownMenuItem v-for="column in targets" :key="column.id" @select="emit('move', column.id)">
              {{ column.title }}
            </ElfDropdownMenuItem>
          </ElfDropdownMenuContent>
        </ElfDropdownMenu>
      </div>
    </ElfCardContent>
  </ElfCard>
</template>
