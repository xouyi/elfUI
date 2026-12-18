<script setup lang="ts">
import { ElfFootnote, ElfNotes, ElfReferences } from '@xouyi/elfui'
</script>

<template>
  <ElfNotes class="w-[26rem] max-w-full">
    <p class="leading-relaxed">
      Helmets are part of the kit and have to be fitted the way the manual describes.<ElfFootnote id="manual">Read the manual of the current model: the fitting rules change between releases.</ElfFootnote>
      Check them during every service visit, not only before the first ride.<ElfFootnote id="service">Loose straps are the usual reason a helmet fails a safety check.</ElfFootnote>
    </p>
    <ElfReferences />
  </ElfNotes>
</template>
