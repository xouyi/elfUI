<script setup lang="ts">
import { ElfCommand, ElfCommandEmpty, ElfCommandGroup, ElfCommandInput, ElfCommandItem, ElfCommandList, ElfCommandShortcut } from '@xouyi/elfui'
import { Calendar, Plus, Settings } from '@lucide/vue'
</script>

<template>
  <ElfCommand class="w-full max-w-sm border">
    <ElfCommandInput />
    <ElfCommandList>
      <ElfCommandEmpty />
      <ElfCommandGroup heading="Actions">
        <ElfCommandItem value="New task">
          <Plus />
          New task
          <ElfCommandShortcut>Ctrl N</ElfCommandShortcut>
        </ElfCommandItem>
        <ElfCommandItem value="Open schedule">
          <Calendar />
          Open schedule
          <ElfCommandShortcut>Ctrl S</ElfCommandShortcut>
        </ElfCommandItem>
        <ElfCommandItem value="Settings">
          <Settings />
          Settings
          <ElfCommandShortcut>Ctrl ,</ElfCommandShortcut>
        </ElfCommandItem>
      </ElfCommandGroup>
    </ElfCommandList>
  </ElfCommand>
</template>
