<script setup lang="ts">
import { ElfFootnote, ElfNotes, ElfReferences } from '@xouyi/elfui'
</script>

<template>
  <ElfNotes class="w-[26rem] max-w-full">
    <p class="leading-relaxed">
      Bumpers are part of the robot and have to be attached the way the manual describes.<ElfFootnote id="manual">Read the manual of the current season: the bumper rules change between games.</ElfFootnote>
      Check them during every pit inspection, not only before the first match.<ElfFootnote id="pit">Loose fasteners are the usual reason a bumper fails an inspection.</ElfFootnote>
    </p>
    <ElfReferences />
  </ElfNotes>
</template>
