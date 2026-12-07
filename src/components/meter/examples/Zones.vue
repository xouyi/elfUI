<script setup lang="ts">
import { ElfMeter } from '@xouyi/elfui'

// Less is better here: the optimum sits below `low`, so a nearly full disk is critical.
const disks = [
  { label: 'Match videos', value: 38 },
  { label: 'Scouting exports', value: 78 },
  { label: 'Backups', value: 96 },
]
</script>

<template>
  <div class="grid w-full max-w-sm gap-4">
    <ElfMeter
      v-for="disk in disks"
      :key="disk.label"
      :label="`${disk.label}: storage used`"
      :value="disk.value"
      :low="70"
      :high="90"
      :optimum="0"
      :value-text="`${disk.value}% used`"
      show-value
    />
  </div>
</template>
