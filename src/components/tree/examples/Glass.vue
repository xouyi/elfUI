<script setup lang="ts">
import { ElfTree } from '@xouyi/elfui'

const items = [
  {
    id: 'docs',
    label: 'Documents',
    children: [
      { id: 'docs/strategy', label: 'Strategy.md' },
      { id: 'docs/budget', label: 'Budget.csv' },
    ],
  },
  { id: 'readme', label: 'README.md' },
]
</script>

<template>
  <div class="relative isolate w-full max-w-xl overflow-hidden rounded-xl p-6">
    <div aria-hidden="true" class="absolute inset-0 -z-10 bg-linear-to-br from-primary via-accent to-success" />
    <div aria-hidden="true" class="absolute -top-8 -left-8 -z-10 size-40 rounded-full bg-warning opacity-80 blur-2xl" />
    <div aria-hidden="true" class="absolute -right-6 -bottom-10 -z-10 size-44 rounded-full bg-destructive opacity-70 blur-2xl" />
    <ElfTree glass :items="items" :default-expanded="['docs']" aria-label="Documents" class="w-full max-w-xs" />
  </div>
</template>
