<script setup lang="ts">
import { ElfSplitterGroup, ElfSplitterHandle, ElfSplitterPanel } from '@xouyi/elfui'
import { ref } from 'vue'

const collapsed = ref(false)
</script>

<template>
  <div class="grid w-full max-w-lg gap-2">
    <ElfSplitterGroup direction="horizontal" class="h-40">
      <ElfSplitterPanel
        :default-size="30"
        :min-size="15"
        :collapsed-size="0"
        collapsible
        class="p-4"
        @collapse="collapsed = true"
        @expand="collapsed = false"
      >
        <p class="text-sm font-medium">
          Sidebar
        </p>
      </ElfSplitterPanel>
      <ElfSplitterHandle with-handle />
      <ElfSplitterPanel :default-size="70" :min-size="30" class="p-4">
        <p class="text-sm font-medium">
          Content
        </p>
      </ElfSplitterPanel>
    </ElfSplitterGroup>
    <p class="text-sm text-muted-foreground" data-testid="collapsed-state">
      Sidebar is {{ collapsed ? 'collapsed' : 'open' }}. Drag the handle past the minimum to collapse it.
    </p>
  </div>
</template>
