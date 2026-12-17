<script setup lang="ts">
import { ElfRankList } from '@xouyi/elfui'
import { ref } from 'vue'

const stops = ref(['Lisbon', 'Porto', 'Coimbra', 'Faro'])
</script>

<template>
  <div class="grid w-full max-w-sm gap-3">
    <ElfRankList v-model="stops" label="Trip stops in order" />
    <p class="text-sm text-muted-foreground">
      Route: {{ stops.join(' then ') }}
    </p>
  </div>
</template>
