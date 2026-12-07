<script setup lang="ts">
import { ElfDiff } from '@xouyi/elfui'

const before = 'Members can view the stock list and edit counts.'
const after = 'Members can view the stock list, edit counts and export it.'
</script>

<template>
  <ElfDiff :before="before" :after="after" class="w-[26rem] max-w-full" />
</template>
