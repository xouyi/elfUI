<script setup lang="ts">
import { ElfTimeline, ElfTimelineConnector, ElfTimelineContent, ElfTimelineItem, ElfTimelineMarker, ElfTimelineTime, ElfTimelineTitle } from '@xouyi/elfui'

const steps = [
  { id: 'design', title: 'Design', datetime: '2026-01-15' },
  { id: 'prototype', title: 'Prototype', datetime: '2026-02-05' },
  { id: 'test', title: 'Test', datetime: '2026-02-25' },
  { id: 'ship', title: 'Ship', datetime: '2026-03-10' },
]
</script>

<template>
  <ElfTimeline align="alternate" class="w-full max-w-md" aria-label="Robot milestones">
    <ElfTimelineItem v-for="step in steps" :key="step.id">
      <ElfTimelineMarker />
      <ElfTimelineConnector />
      <ElfTimelineContent>
        <ElfTimelineTitle>{{ step.title }}</ElfTimelineTitle>
        <ElfTimelineTime :datetime="step.datetime" />
      </ElfTimelineContent>
    </ElfTimelineItem>
  </ElfTimeline>
</template>
