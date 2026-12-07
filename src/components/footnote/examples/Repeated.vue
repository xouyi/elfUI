<script setup lang="ts">
import { ElfFootnote, ElfNotes, ElfReferences } from '@xouyi/elfui'
</script>

<template>
  <ElfNotes class="w-[26rem] max-w-full">
    <p class="leading-relaxed">
      The battery is checked before the match.<ElfFootnote id="battery">Charge, label and inspect every battery before it goes on the robot.</ElfFootnote>
      It is checked again after the match, because a battery that sagged under load is a finding too.<ElfFootnote id="battery" />
    </p>
    <ElfReferences as="h3" title="Notes" />
  </ElfNotes>
</template>
