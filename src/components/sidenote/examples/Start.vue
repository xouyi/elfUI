<script setup lang="ts">
import { ElfSidenote } from '@xouyi/elfui'
</script>

<template>
  <div class="w-[26rem] max-w-full lg:w-[40rem] lg:ps-[16.5rem]">
    <p class="leading-relaxed">
      Place the note in the start margin for right-to-left text or a left-hand layout.
      <ElfSidenote side="start" marker="†">From the lg breakpoint this note sits left of the paragraph; below it, it opens inline.</ElfSidenote>
      The paragraph keeps its reading order either way.
    </p>
  </div>
</template>
