<script setup lang="ts">
import { ElfSplitterGroup, ElfSplitterHandle, ElfSplitterPanel } from '@xouyi/elfui'
</script>

<template>
  <ElfSplitterGroup direction="horizontal" auto-save-id="elf-splitter-with-handle" class="h-40 w-full max-w-lg">
    <ElfSplitterPanel :default-size="50" :min-size="25" class="p-4">
      <p class="text-sm font-medium">
        Before
      </p>
    </ElfSplitterPanel>
    <ElfSplitterHandle with-handle />
    <ElfSplitterPanel :default-size="50" :min-size="25" class="p-4">
      <p class="text-sm font-medium">
        After
      </p>
    </ElfSplitterPanel>
  </ElfSplitterGroup>
</template>
