<script setup lang="ts">
import { ElfDatum } from '@xouyi/elfui'
</script>

<template>
  <p class="flex flex-wrap items-center gap-2 text-sm">
    <span class="text-muted-foreground">Gear ratio</span>
    <ElfDatum
      value="7.5 : 1"
      label="Gear ratio"
      source="Drivetrain datasheet"
      as-of="2026-01-20T09:00:00+03:00"
      now="2026-03-14T14:20:00+03:00"
      time-zone="Europe/Istanbul"
    >
      <template #detail>
        <p class="text-xs text-muted-foreground">
          Confirmed against the gearbox that is installed in the robot.
        </p>
      </template>
    </ElfDatum>
  </p>
</template>
