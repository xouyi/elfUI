<script setup lang="ts">
import { ElfBadge, ElfCard, ElfCardContent, ElfCardDescription, ElfCardHeader, ElfCardTitle } from '@xouyi/elfui'

const sections = [
  { title: 'Dough', description: 'Mixers and proofing.', status: 'Ready' },
  { title: 'Ovens', description: 'Deck and rack ovens.', status: 'In progress' },
  { title: 'Pastry', description: 'Lamination and fillings.', status: 'Ready' },
  { title: 'Packaging', description: 'Boxes and labels.', status: 'Blocked' },
  { title: 'Delivery', description: 'Vans and routes.', status: 'Ready' },
  { title: 'Cleaning', description: 'Rotas and supplies.', status: 'In progress' },
]
</script>

<template>
  <!-- auto-fit: as many 16rem columns as fit; one column at 360px, no breakpoints needed. -->
  <div class="grid w-full grid-cols-[repeat(auto-fit,minmax(min(16rem,100%),1fr))] gap-4">
    <ElfCard v-for="s in sections" :key="s.title">
      <ElfCardHeader>
        <ElfCardTitle>{{ s.title }}</ElfCardTitle>
        <ElfCardDescription>{{ s.description }}</ElfCardDescription>
      </ElfCardHeader>
      <ElfCardContent>
        <ElfBadge variant="secondary">
          {{ s.status }}
        </ElfBadge>
      </ElfCardContent>
    </ElfCard>
  </div>
</template>
