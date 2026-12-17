<script setup lang="ts">
import { ElfTimeline, ElfTimelineConnector, ElfTimelineContent, ElfTimelineItem, ElfTimelineMarker, ElfTimelineTime, ElfTimelineTitle } from '@xouyi/elfui'

const events = [
  { id: 'call', title: 'Call for entries', datetime: '2026-01-10', text: 'Submissions open and the jury reads the guidelines.' },
  { id: 'selection', title: 'Selection', datetime: '2026-02-01', text: 'The programme takes shape.' },
  { id: 'opening', title: 'Opening night', datetime: '2026-03-20', text: 'Twelve screenings and the awards ceremony.' },
]
</script>

<template>
  <ElfTimeline class="w-full max-w-sm" aria-label="Festival schedule">
    <ElfTimelineItem v-for="event in events" :key="event.id">
      <ElfTimelineMarker />
      <ElfTimelineConnector />
      <ElfTimelineContent>
        <ElfTimelineTitle>{{ event.title }}</ElfTimelineTitle>
        <ElfTimelineTime :datetime="event.datetime" />
        <p class="mt-1 text-muted-foreground">
          {{ event.text }}
        </p>
      </ElfTimelineContent>
    </ElfTimelineItem>
  </ElfTimeline>
</template>
