<script setup lang="ts">
import { ElfLogbook } from '@xouyi/elfui'

// A lab notebook, grouped by calendar day. The headings follow the order of the entries.
const entries = [
  { id: 1, time: '2026-04-06T09:10:00', author: 'Bench A', text: 'Prepared the 0.5 M buffer. pH 7.4 after adjustment.', tags: ['buffer'] },
  { id: 2, time: '2026-04-06T15:30:00', author: 'Bench A', text: 'Cells passaged 1:4. No contamination under the microscope.', tags: ['cells'] },
  { id: 3, time: '2026-04-07T10:05:00', author: 'Bench B', text: 'Gel run for 45 minutes at 100 V. Bands are sharp; image saved to the shared folder.', tags: ['gel', 'imaging'] },
]
</script>

<template>
  <div class="w-full max-w-xl">
    <ElfLogbook :entries="entries" group-by="day" readonly label="Lab notebook" />
  </div>
</template>
