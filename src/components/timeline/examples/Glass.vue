<script setup lang="ts">
import { ElfTimeline, ElfTimelineConnector, ElfTimelineContent, ElfTimelineItem, ElfTimelineMarker, ElfTimelineTime, ElfTimelineTitle } from '@xouyi/elfui'
</script>

<template>
  <div class="relative isolate w-full max-w-xl overflow-hidden rounded-xl p-6">
    <div aria-hidden="true" class="absolute inset-0 -z-10 bg-linear-to-br from-primary via-accent to-success" />
    <div aria-hidden="true" class="absolute -top-8 -left-8 -z-10 size-40 rounded-full bg-warning opacity-80 blur-2xl" />
    <div aria-hidden="true" class="absolute -right-6 -bottom-10 -z-10 size-44 rounded-full bg-destructive opacity-70 blur-2xl" />
    <ElfTimeline aria-label="Class log" class="w-full max-w-xs">
      <ElfTimelineItem>
        <ElfTimelineMarker />
        <ElfTimelineConnector />
        <ElfTimelineContent glass>
          <ElfTimelineTitle>Warm-up</ElfTimelineTitle>
          <ElfTimelineTime datetime="2026-03-20" />
        </ElfTimelineContent>
      </ElfTimelineItem>
      <ElfTimelineItem>
        <ElfTimelineMarker />
        <ElfTimelineConnector />
        <ElfTimelineContent glass>
          <ElfTimelineTitle>Main session</ElfTimelineTitle>
          <ElfTimelineTime datetime="2026-03-20" />
        </ElfTimelineContent>
      </ElfTimelineItem>
    </ElfTimeline>
  </div>
</template>
