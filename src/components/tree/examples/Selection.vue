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
    id: 'season',
    label: 'Season 2026',
    children: [
      { id: 'istanbul', label: 'Istanbul Regional' },
      { id: 'izmir', label: 'Izmir Regional' },
    ],
  },
  { id: 'offseason', label: 'Off-season events' },
]

const selected = ref<Node | undefined>(items[0]!.children![0])
</script>

<template>
  <div class="grid w-full max-w-xs gap-2">
    <ElfTree v-model="selected" :items="items" :default-expanded="['season']" aria-label="Events" :icons="false" />
    <p class="text-sm text-muted-foreground">
      Selected: {{ selected?.label ?? 'nothing' }}
    </p>
  </div>
</template>
