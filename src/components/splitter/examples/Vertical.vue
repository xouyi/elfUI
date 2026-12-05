<script setup lang="ts">
import { ElfSplitterGroup, ElfSplitterHandle, ElfSplitterPanel } from '@xouyi/elfui'
</script>

<template>
  <ElfSplitterGroup direction="vertical" class="h-64 w-full max-w-lg">
    <ElfSplitterPanel :default-size="60" :min-size="25" class="p-4">
      <p class="text-sm font-medium">
        Code
      </p>
    </ElfSplitterPanel>
    <ElfSplitterHandle />
    <ElfSplitterPanel :default-size="40" :min-size="20" class="p-4">
      <p class="text-sm font-medium">
        Console
      </p>
    </ElfSplitterPanel>
  </ElfSplitterGroup>
</template>
