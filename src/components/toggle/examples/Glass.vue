<script setup lang="ts">
import { ElfToggle } from '@xouyi/elfui'
import { Bold, Italic } from '@lucide/vue'
</script>

<template>
  <div class="relative isolate w-full max-w-xl overflow-hidden rounded-xl p-6">
    <div aria-hidden="true" class="absolute inset-0 -z-10 bg-linear-to-br from-primary via-accent to-success" />
    <div aria-hidden="true" class="absolute -top-8 -left-8 -z-10 size-40 rounded-full bg-warning opacity-80 blur-2xl" />
    <div aria-hidden="true" class="absolute -right-6 -bottom-10 -z-10 size-44 rounded-full bg-destructive opacity-70 blur-2xl" />
    <div class="flex flex-wrap gap-2">
      <ElfToggle glass aria-label="Bold" default-pressed>
        <Bold />
      </ElfToggle>
      <ElfToggle glass variant="outline" aria-label="Italic">
        <Italic />
      </ElfToggle>
      <ElfToggle glass variant="outline">
        Notifications
      </ElfToggle>
    </div>
  </div>
</template>
