<script setup lang="ts">
import { ElfBadge, ElfCard, ElfCardContent, ElfCardDescription, ElfCardHeader, ElfCardTitle } from '@xouyi/elfui'

const sections = [
  { title: 'Drive', description: 'Swerve modules and gearboxes.', status: 'Ready' },
  { title: 'Intake', description: 'Rollers and the wrist.', status: 'In progress' },
  { title: 'Shooter', description: 'Flywheel and hood.', status: 'Ready' },
  { title: 'Climber', description: 'Hooks and winch.', status: 'Blocked' },
  { title: 'Vision', description: 'Cameras and the mast.', status: 'Ready' },
  { title: 'Electrical', description: 'Battery, PDH and wiring.', status: 'In progress' },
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
