<script setup lang="ts">
import { ElfConfigProvider, ElfTimeline, ElfTimelineConnector, ElfTimelineContent, ElfTimelineItem, ElfTimelineMarker, ElfTimelineTime, ElfTimelineTitle } from '@xouyi/elfui'
</script>

<template>
  <ElfConfigProvider locale="tr">
    <ElfTimeline class="w-full max-w-sm" aria-label="Sezon takvimi">
      <ElfTimelineItem>
        <ElfTimelineMarker />
        <ElfTimelineConnector />
        <ElfTimelineContent>
          <ElfTimelineTitle>Sezon açılışı</ElfTimelineTitle>
          <ElfTimelineTime datetime="2026-01-10" />
        </ElfTimelineContent>
      </ElfTimelineItem>
      <ElfTimelineItem>
        <ElfTimelineMarker />
        <ElfTimelineConnector />
        <ElfTimelineContent>
          <ElfTimelineTitle>İstanbul Bölgesel</ElfTimelineTitle>
          <ElfTimelineTime datetime="2026-03-20" />
        </ElfTimelineContent>
      </ElfTimelineItem>
    </ElfTimeline>
  </ElfConfigProvider>
</template>
