<script setup lang="ts">
import { ElfTimeline, ElfTimelineConnector, ElfTimelineContent, ElfTimelineItem, ElfTimelineMarker, ElfTimelineTime, ElfTimelineTitle } from '@xouyi/elfui'

const stages = [
  { id: 'q', title: 'Heats', datetime: '2026-03-20' },
  { id: 'p', title: 'Semifinals', datetime: '2026-03-21' },
  { id: 'f', title: 'Finals', datetime: '2026-03-22' },
]
</script>

<template>
  <ElfTimeline orientation="horizontal" class="w-full max-w-lg" aria-label="Swim meet schedule">
    <ElfTimelineItem v-for="stage in stages" :key="stage.id">
      <ElfTimelineMarker />
      <ElfTimelineConnector />
      <ElfTimelineContent>
        <ElfTimelineTitle>{{ stage.title }}</ElfTimelineTitle>
        <ElfTimelineTime :datetime="stage.datetime" />
      </ElfTimelineContent>
    </ElfTimelineItem>
  </ElfTimeline>
</template>
