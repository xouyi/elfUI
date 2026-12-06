<script setup lang="ts">
import { ElfStatCard } from '@xouyi/elfui'
</script>

<template>
  <div class="relative isolate w-full max-w-xl overflow-hidden rounded-xl p-6">
    <div aria-hidden="true" class="absolute inset-0 -z-10 bg-linear-to-br from-primary via-accent to-success" />
    <div aria-hidden="true" class="absolute -top-8 -left-8 -z-10 size-40 rounded-full bg-warning opacity-80 blur-2xl" />
    <div aria-hidden="true" class="absolute -right-6 -bottom-10 -z-10 size-44 rounded-full bg-destructive opacity-70 blur-2xl" />
    <div class="grid gap-3 sm:grid-cols-2">
      <ElfStatCard glass label="Uptime" value="99.9%" trend="+0.2%" trend-direction="up" trend-label="up 0.2 percent" variant="success" hint="last 30 days" />
      <ElfStatCard glass label="Sessions" value="212" trend="0" trend-direction="flat" trend-label="unchanged" hint="today" />
    </div>
  </div>
</template>
