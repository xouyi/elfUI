<script setup lang="ts">
import { ElfTree } from '@xouyi/elfui'
import { ref } from 'vue'

interface Node {
  id: string
  label: string
  children?: Node[]
}

const items: Node[] = [
  {
    id: 'mechanical',
    label: 'Mechanical',
    children: [
      { id: 'drivetrain', label: 'Drivetrain' },
      { id: 'intake', label: 'Intake' },
    ],
  },
  {
    id: 'software',
    label: 'Software',
    children: [
      { id: 'vision', label: 'Vision' },
      { id: 'autonomous', label: 'Autonomous' },
    ],
  },
]

const selected = ref<Node[]>([])
</script>

<template>
  <div class="grid w-full max-w-xs gap-2">
    <ElfTree
      v-model="selected"
      multiple
      :items="items"
      :default-expanded="['mechanical', 'software']"
      aria-label="Subteams"
    />
    <p class="text-sm text-muted-foreground">
      {{ selected.length }} selected
    </p>
  </div>
</template>
