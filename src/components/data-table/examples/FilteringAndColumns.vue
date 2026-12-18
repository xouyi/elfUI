<script setup lang="ts">
import { createDataTableColumnHelper, ElfButton, ElfDataTable } from '@xouyi/elfui'
import { ref } from 'vue'

interface Parcel {
  id: string
  depot: string
  recipient: string
  weight: number
  status: string
}

const parcels: Parcel[] = [
  { id: 'P101', depot: 'North hub', recipient: 'Amara Okafor', weight: 2.4, status: 'Delivered' },
  { id: 'P118', depot: 'North hub', recipient: 'Jonas Weber', weight: 1.1, status: 'Delayed' },
  { id: 'P124', depot: 'North hub', recipient: 'Carlos Mendes', weight: 3.8, status: 'Delivered' },
  { id: 'P131', depot: 'North hub', recipient: 'Mei Lin', weight: 0.6, status: 'Delivered' },
  { id: 'R2', depot: 'Returns', recipient: 'Marta Silva', weight: 5.2, status: 'Delayed' },
  { id: 'R5', depot: 'Returns', recipient: 'Ivan Petrov', weight: 1.9, status: 'Delivered' },
]

const col = createDataTableColumnHelper<Parcel>()
const columns = [
  col.accessor('id', { header: 'Parcel' }),
  col.accessor('depot', { header: 'Depot' }),
  col.accessor('recipient', { header: 'Recipient' }),
  col.accessor('status', { header: 'Status' }),
  col.accessor('weight', { header: 'Weight' }),
]

const search = ref('')
const visibility = ref<Record<string, boolean>>({ depot: false })
</script>

<template>
  <ElfDataTable
    v-model:global-filter="search"
    v-model:column-visibility="visibility"
    caption="Parcel tracking"
    :columns="columns"
    :data="parcels"
    row-key="id"
    searchable
    column-toggle
  >
    <template #actions>
      <ElfButton variant="outline" @click="search = 'Delivered'">
        Delivered only
      </ElfButton>
    </template>
  </ElfDataTable>
</template>
