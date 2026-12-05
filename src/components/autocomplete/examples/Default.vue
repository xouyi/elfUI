<script setup lang="ts">
import { ElfAutocomplete } from '@xouyi/elfui'
import { ref } from 'vue'

const cities = ['Istanbul', 'Ankara', 'Izmir', 'Bursa', 'Antalya', 'Adana', 'Konya']
const city = ref('')
</script>

<template>
  <div class="grid w-full max-w-xs gap-2">
    <ElfAutocomplete v-model="city" :suggestions="cities" placeholder="Home city" aria-label="Home city" />
    <p class="text-sm text-muted-foreground">
      {{ city ? `You typed: ${city}` : 'Type anything or pick a suggestion.' }}
    </p>
  </div>
</template>
