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
        id: 'src/subsystems',
        label: 'subsystems',
        children: [
          { id: 'src/subsystems/Drive.java', label: 'Drive.java' },
          { id: 'src/subsystems/Arm.java', label: 'Arm.java' },
        ],
      },
      { id: 'src/Robot.java', label: 'Robot.java' },
      { id: 'src/Constants.java', label: 'Constants.java' },
    ],
  },
  {
    id: 'vendordeps',
    label: 'vendordeps',
    children: [{ id: 'vendordeps/Phoenix6.json', label: 'Phoenix6.json' }],
  },
  { id: 'build.gradle', label: 'build.gradle' },
]

const expanded = ref(['src'])
</script>

<template>
  <ElfTree
    v-model:expanded="expanded"
    :items="files"
    aria-label="Robot project files"
    class="w-full max-w-xs"
  />
</template>
