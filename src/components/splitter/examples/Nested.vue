<script setup lang="ts">
import { ElfSplitterGroup, ElfSplitterHandle, ElfSplitterPanel } from '@xouyi/elfui'
</script>

<template>
  <ElfSplitterGroup direction="horizontal" class="h-72 w-full max-w-lg">
    <ElfSplitterPanel :default-size="30" :min-size="20" class="p-4">
      <p class="text-sm font-medium">
        Teams
      </p>
    </ElfSplitterPanel>
    <ElfSplitterHandle show-handle />
    <ElfSplitterPanel :default-size="70" :min-size="30">
      <ElfSplitterGroup direction="vertical" class="rounded-none border-0">
        <ElfSplitterPanel :default-size="55" :min-size="25" class="p-4">
          <p class="text-sm font-medium">
            Schedule
          </p>
        </ElfSplitterPanel>
        <ElfSplitterHandle show-handle label="Resize schedule and notes" />
        <ElfSplitterPanel :default-size="45" :min-size="20" class="p-4">
          <p class="text-sm font-medium">
            Notes
          </p>
        </ElfSplitterPanel>
      </ElfSplitterGroup>
    </ElfSplitterPanel>
  </ElfSplitterGroup>
</template>
