<script setup lang="ts">
import { ElfDiff } from '@xouyi/elfui'

const before = 'A servo turns to an angle you set.\nIt needs a signal wire, power and ground.\nUse a separate supply for large servos.'
const after = 'A servo turns to an angle you set.\nIt needs a signal wire, power and ground.\nA large servo can pull enough current to reset the controller, so give it its own supply.'
</script>

<template>
  <div class="w-[32rem] max-w-full space-y-2">
    <h3 class="text-sm font-medium">
      Lesson revision: Servos
    </h3>
    <ElfDiff :before="before" :after="after" />
  </div>
</template>
