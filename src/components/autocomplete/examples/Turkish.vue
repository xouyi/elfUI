<script setup lang="ts">
import { ElfAutocomplete, ElfConfigProvider } from '@xouyi/elfui'
import { ref } from 'vue'

const cities = ['İstanbul', 'Ankara', 'İzmir', 'Bursa', 'Antalya']
const city = ref('')
</script>

<template>
  <ElfConfigProvider locale="tr">
    <div class="w-full max-w-xs">
      <ElfAutocomplete v-model="city" :suggestions="cities" placeholder="Şehir" aria-label="Şehir" />
    </div>
  </ElfConfigProvider>
</template>
