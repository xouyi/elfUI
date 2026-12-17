<script setup lang="ts">
import { ElfStatusGlyph } from '@xouyi/elfui'

const checks = [
  { name: 'Sign-in', status: 'ok', label: 'Responding' },
  { name: 'Calendar sync', status: 'warning', label: 'Delayed' },
  { name: 'Exports', status: 'error', label: 'Failing' },
  { name: 'Notifications', status: 'pending', label: 'Checking' },
  { name: 'Backups', status: 'unknown', label: 'No report yet' },
] as const
</script>

<template>
  <section aria-labelledby="health-title" class="w-full max-w-sm">
    <h3 id="health-title" class="mb-2 text-sm font-semibold">
      Service checks
    </h3>
    <ul class="divide-y rounded-lg border text-sm">
      <li v-for="check in checks" :key="check.name" class="flex flex-wrap items-center justify-between gap-2 px-3 py-2">
        <span>{{ check.name }}</span>
        <ElfStatusGlyph :status="check.status" :label="check.label" />
      </li>
    </ul>
    <p class="mt-2 text-xs text-muted-foreground">
      Sample statuses for this demo. In an app, each one comes from a real health check.
    </p>
  </section>
</template>
