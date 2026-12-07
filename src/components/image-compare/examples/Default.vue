<script setup lang="ts">
import { ElfImageCompare } from '@xouyi/elfui'
</script>

<template>
  <!-- Sample drawings: the intake sketch (before) and the built part (after), drawn with theme tokens. -->
  <div class="w-[32rem] max-w-full">
    <ElfImageCompare before-label="Sketch" after-label="Built" label="Intake: sketch and built part">
      <template #before>
        <svg viewBox="0 0 320 180" role="img" aria-label="Intake sketch: outline of the frame, two rollers and the hopper">
          <rect width="320" height="180" class="fill-muted" />
          <g class="fill-none stroke-muted-foreground" stroke-width="2" stroke-dasharray="6 4">
            <rect x="60" y="40" width="200" height="100" rx="6" />
            <circle cx="100" cy="90" r="22" />
            <circle cx="220" cy="90" r="22" />
            <path d="M130 60 H190 L180 120 H140 Z" />
          </g>
        </svg>
      </template>
      <template #after>
        <svg viewBox="0 0 320 180" role="img" aria-label="Built intake: aluminium frame, two green rollers and the hopper">
          <rect width="320" height="180" class="fill-card" />
          <rect x="60" y="40" width="200" height="100" rx="6" class="fill-secondary stroke-foreground" stroke-width="2" />
          <circle cx="100" cy="90" r="22" class="fill-success" />
          <circle cx="220" cy="90" r="22" class="fill-success" />
          <path d="M130 60 H190 L180 120 H140 Z" class="fill-primary" />
        </svg>
      </template>
    </ElfImageCompare>
  </div>
</template>
