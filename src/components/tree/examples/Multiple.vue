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
    id: 'frames',
    label: 'Frames',
    children: [
      { id: 'steel', label: 'Steel' },
      { id: 'carbon', label: 'Carbon' },
    ],
  },
  {
    id: 'wheels',
    label: 'Wheels',
    children: [
      { id: 'road', label: 'Road' },
      { id: 'gravel', label: 'Gravel' },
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
      :default-expanded="['frames', 'wheels']"
      aria-label="Bike parts"
    />
    <p class="text-sm text-muted-foreground">
      {{ selected.length }} selected
    </p>
  </div>
</template>
