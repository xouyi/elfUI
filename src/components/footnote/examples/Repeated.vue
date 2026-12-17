<script setup lang="ts">
import { ElfFootnote, ElfNotes, ElfReferences } from '@xouyi/elfui'
</script>

<template>
  <ElfNotes class="w-[26rem] max-w-full">
    <p class="leading-relaxed">
      The tyre pressure is checked before the ride.<ElfFootnote id="pressure">Inflate, label and inspect every tyre before it goes on the bike.</ElfFootnote>
      It is checked again after the ride, because a tyre that lost pressure under load is a finding too.<ElfFootnote id="pressure" />
    </p>
    <ElfReferences as="h3" title="Notes" />
  </ElfNotes>
</template>
