<script setup lang="ts">
import { ElfBadge, ElfTree } from '@xouyi/elfui'
import { Cpu, Wrench } from '@lucide/vue'

interface Node {
  id: string
  label: string
  count?: number
  children?: Node[]
}

const items: Node[] = [
  {
    id: 'tasks',
    label: 'Kitchen tasks',
    count: 3,
    children: [
      { id: 'cabinets', label: 'Cabinets' },
      { id: 'wiring', label: 'Wiring' },
      { id: 'plumbing', label: 'Plumbing' },
    ],
  },
  { id: 'inspection', label: 'Inspection', count: 1 },
]
</script>

<template>
  <ElfTree :items="items" :default-expanded="['tasks']" aria-label="Kitchen tasks" class="w-full max-w-xs">
    <template #icon="{ hasChildren }">
      <Wrench v-if="hasChildren" class="size-4" />
      <Cpu v-else class="size-4" />
    </template>
    <template #item="{ item }">
      <span class="min-w-0 flex-1 truncate">{{ item.label }}</span>
      <ElfBadge v-if="item.count" variant="secondary">
        {{ item.count }}
      </ElfBadge>
    </template>
  </ElfTree>
</template>
