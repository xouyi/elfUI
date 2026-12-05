<script setup lang="ts">
import { ElfSlider } from '@xouyi/elfui'
import { ref } from 'vue'

const price = ref([200, 800])
</script>

<template>
  <div class="grid w-80 max-w-full gap-3">
    <ElfSlider
      v-model="price"
      :min="0"
      :max="1000"
      :step="10"
      :min-steps-between-thumbs="1"
      :thumb-labels="['Minimum price', 'Maximum price']"
    />
    <output class="text-sm text-muted-foreground tabular-nums">{{ price[0] }} to {{ price[1] }} TRY</output>
  </div>
</template>
