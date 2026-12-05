<script setup lang="ts">
import { ElfSplitterGroup, ElfSplitterHandle, ElfSplitterPanel } from '@xouyi/elfui'
</script>

<template>
  <ElfSplitterGroup direction="horizontal" class="h-40 w-full max-w-lg">
    <ElfSplitterPanel :default-size="35" :min-size="20" class="p-4">
      <p class="text-sm font-medium">
        Scouting list
      </p>
    </ElfSplitterPanel>
    <ElfSplitterHandle />
    <ElfSplitterPanel :default-size="65" :min-size="30" class="p-4">
      <p class="text-sm font-medium">
        Match details
      </p>
    </ElfSplitterPanel>
  </ElfSplitterGroup>
</template>
