<script setup lang="ts">
import { ElfTally } from '@xouyi/elfui'
import { ref } from 'vue'

const laps = ref(3)
</script>

<template>
  <div class="grid gap-3">
    <ElfTally v-model="laps" label="Laps completed" :history="5" />
    <p class="text-sm text-muted-foreground">
      {{ laps }} of 10 laps, {{ 10 - laps }} to go
    </p>
  </div>
</template>
