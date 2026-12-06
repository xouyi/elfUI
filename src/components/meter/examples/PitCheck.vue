<script setup lang="ts">
import { ElfDatum, ElfMeter, ElfStatusGlyph } from '@xouyi/elfui'
</script>

<template>
  <section aria-labelledby="pit-check-title" class="grid w-full max-w-md gap-3 rounded-lg border p-4">
    <div class="flex flex-wrap items-baseline justify-between gap-2">
      <h3 id="pit-check-title" class="text-sm font-semibold">
        Pit check, robot battery
      </h3>
      <ElfStatusGlyph status="warning" label="Charge soon" size="sm" />
    </div>
    <ElfMeter
      label="Battery voltage"
      :value="11.9"
      :min="10"
      :max="15"
      :low="12"
      :high="13.5"
      :optimum="12.8"
      value-text="11.9 V of 15 V"
      show-value
    />
    <p class="flex flex-wrap items-center gap-2 text-xs text-muted-foreground">
      Last reading
      <ElfDatum
        :value="11.9"
        unit="V"
        label="Battery voltage"
        source="Pit battery sensor"
        as-of="2026-03-14T14:05:00+03:00"
        :stale-after="900000"
        now="2026-03-14T14:10:00+03:00"
        time-zone="Europe/Istanbul"
      />
    </p>
    <p class="text-xs text-muted-foreground">
      Sample readings for this demo, not a live robot.
    </p>
  </section>
</template>
