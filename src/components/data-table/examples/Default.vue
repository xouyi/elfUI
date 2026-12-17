<script setup lang="ts">
import { createDataTableColumnHelper, ElfDataTable } from '@xouyi/elfui'
import { ref } from 'vue'

interface Part {
  id: string
  name: string
  subsystem: string
  weight: number
}

const parts: Part[] = [
  { id: 'p1', name: 'Alloy frame', subsystem: 'Frame', weight: 4.2 },
  { id: 'p2', name: 'Wheelset', subsystem: 'Wheels', weight: 3.1 },
  { id: 'p3', name: 'Saddle', subsystem: 'Cockpit', weight: 0.8 },
  { id: 'p4', name: 'Handlebar', subsystem: 'Cockpit', weight: 1.4 },
  { id: 'p5', name: 'Crankset', subsystem: 'Gears', weight: 2.6 },
  { id: 'p6', name: 'Chain guard', subsystem: 'Frame', weight: 0.5 },
  { id: 'p7', name: 'Mudguard bracket', subsystem: 'Frame', weight: 0.3 },
  { id: 'p8', name: 'Front light', subsystem: 'Lights', weight: 0.9 },
  { id: 'p9', name: 'Rear cassette', subsystem: 'Gears', weight: 1.7 },
  { id: 'p10', name: 'Derailleur', subsystem: 'Gears', weight: 0.6 },
  { id: 'p11', name: 'Wheel hub', subsystem: 'Wheels', weight: 0.7 },
  { id: 'p12', name: 'Cable guide', subsystem: 'Frame', weight: 0.4 },
]

const col = createDataTableColumnHelper<Part>()
const columns = [
  col.accessor('name', { header: 'Part' }),
  col.accessor('subsystem', { header: 'Group' }),
  col.accessor('weight', { header: 'Weight (kg)' }),
]

const sorting = ref([{ id: 'weight', desc: true }])
</script>

<template>
  <ElfDataTable
    v-model:sorting="sorting"
    caption="Bike parts"
    :columns="columns"
    :data="parts"
    row-key="id"
    :page-size="5"
    class="w-full"
  />
</template>
