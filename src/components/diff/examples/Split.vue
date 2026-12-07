<script setup lang="ts">
import { ElfDiff } from '@xouyi/elfui'

const before = 'Drive practice is on Saturday at 10:00 in the workshop.'
const after = 'Drive practice is on Sunday at 10:00 in the gym.'
</script>

<template>
  <ElfDiff mode="split" :before="before" :after="after" class="w-[32rem] max-w-full" />
</template>
