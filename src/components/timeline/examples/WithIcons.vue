<script setup lang="ts">
import { ElfTimeline, ElfTimelineConnector, ElfTimelineContent, ElfTimelineItem, ElfTimelineMarker, ElfTimelineTime, ElfTimelineTitle } from '@xouyi/elfui'
import { AlertTriangle, Check, X } from '@lucide/vue'
</script>

<template>
  <ElfTimeline class="w-full max-w-sm" aria-label="Delivery history">
    <ElfTimelineItem>
      <ElfTimelineMarker variant="success">
        <Check />
      </ElfTimelineMarker>
      <ElfTimelineConnector />
      <ElfTimelineContent>
        <ElfTimelineTitle>Parcel scanned</ElfTimelineTitle>
        <ElfTimelineTime datetime="2026-03-20T09:30:00Z" />
      </ElfTimelineContent>
    </ElfTimelineItem>
    <ElfTimelineItem>
      <ElfTimelineMarker variant="warning">
        <AlertTriangle />
      </ElfTimelineMarker>
      <ElfTimelineConnector />
      <ElfTimelineContent>
        <ElfTimelineTitle>Address fix required</ElfTimelineTitle>
        <ElfTimelineTime datetime="2026-03-20T10:15:00Z" />
      </ElfTimelineContent>
    </ElfTimelineItem>
    <ElfTimelineItem>
      <ElfTimelineMarker variant="destructive">
        <X />
      </ElfTimelineMarker>
      <ElfTimelineConnector />
      <ElfTimelineContent>
        <ElfTimelineTitle>Delivery rejected</ElfTimelineTitle>
        <ElfTimelineTime datetime="2026-03-20T11:00:00Z" />
      </ElfTimelineContent>
    </ElfTimelineItem>
  </ElfTimeline>
</template>
