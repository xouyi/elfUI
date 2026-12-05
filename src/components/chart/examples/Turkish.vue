<script setup lang="ts">
import { ElfBarChart, ElfConfigProvider } from '@xouyi/elfui'

const data = [
  { etkinlik: 'Hafta 1', puan: 1250.5, hedef: 1500 },
  { etkinlik: 'Hafta 2', puan: 1830.25, hedef: 1500 },
  { etkinlik: 'Hafta 3', puan: 2410, hedef: 2000 },
]
const config = { puan: { label: 'Puan' }, hedef: { label: 'Hedef' } }
</script>

<template>
  <ElfConfigProvider locale="tr">
    <ElfBarChart
      class="w-full max-w-2xl"
      :data="data"
      index="etkinlik"
      :categories="['puan', 'hedef']"
      :config="config"
      index-label="Etkinlik"
      title="Etkinliklere göre puan"
      description="Puanlar her hafta artıyor."
    />
  </ElfConfigProvider>
</template>
