<script setup lang="ts">
import { ElfTimeline, ElfTimelineConnector, ElfTimelineContent, ElfTimelineItem, ElfTimelineMarker, ElfTimelineTime, ElfTimelineTitle } from '@xouyi/elfui'

const events = [
  { id: 'kickoff', title: 'Kickoff', datetime: '2026-01-10', text: 'The game is revealed and the team reads the manual.' },
  { id: 'build', title: 'Build season', datetime: '2026-02-01', text: 'Drivetrain and mechanisms take shape.' },
  { id: 'regional', title: 'Istanbul Regional', datetime: '2026-03-20', text: 'Twelve qualification matches and the playoffs.' },
]
</script>

<template>
  <ElfTimeline class="w-full max-w-sm" aria-label="Season events">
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
