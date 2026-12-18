<script setup lang="ts">
import { ElfTree } from '@xouyi/elfui'
import { ref } from 'vue'

interface FileNode {
  id: string
  label: string
  children?: FileNode[]
}

const files: FileNode[] = [
  {
    id: 'src',
    label: 'src',
    children: [
      {
        id: 'src/services',
        label: 'services',
        children: [
          { id: 'src/services/Orders.ts', label: 'Orders.ts' },
          { id: 'src/services/Billing.ts', label: 'Billing.ts' },
        ],
      },
      { id: 'src/App.ts', label: 'App.ts' },
      { id: 'src/Config.ts', label: 'Config.ts' },
    ],
  },
  {
    id: 'vendor',
    label: 'vendor',
    children: [{ id: 'vendor/Locale.json', label: 'Locale.json' }],
  },
  { id: 'package.json', label: 'package.json' },
]

const expanded = ref(['src'])
</script>

<template>
  <ElfTree
    v-model:expanded="expanded"
    :items="files"
    aria-label="Project files"
    class="w-full max-w-xs"
  />
</template>
