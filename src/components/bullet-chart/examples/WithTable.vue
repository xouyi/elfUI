<script setup lang="ts">
import { ElfBulletChart } from '@xouyi/elfui'

const ranges = [{ to: 40 }, { to: 70 }, { to: 100 }]
</script>

<template>
  <div class="grid w-full max-w-md gap-1">
    <ElfBulletChart label="Storage used" table :value="58" :target="70" :ranges="ranges" :format="{ style: 'unit', unit: 'percent' }" />
    <p class="text-sm text-muted-foreground">
      Sample data. Unnamed bands are read as "range 2 of 3"; the table is available to screen readers.
    </p>
  </div>
</template>
