<script setup lang="ts">
import { ElfField, ElfFieldControl, ElfInput } from '@xouyi/elfui'
</script>

<template>
  <ElfField label="Email" description="We only use it to send class reminders." class="w-80">
    <ElfFieldControl>
      <ElfInput type="email" placeholder="you@example.com" />
    </ElfFieldControl>
  </ElfField>
</template>
