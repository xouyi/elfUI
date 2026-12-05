<script setup lang="ts">
import {
  ElfMenubar,
  ElfMenubarContent,
  ElfMenubarItem,
  ElfMenubarMenu,
  ElfMenubarSeparator,
  ElfMenubarTrigger,
} from '@xouyi/elfui'
</script>

<template>
  <div class="relative isolate w-full max-w-xl min-h-60 overflow-hidden rounded-xl p-6">
    <div aria-hidden="true" class="absolute inset-0 -z-10 bg-linear-to-br from-primary via-accent to-success" />
    <div aria-hidden="true" class="absolute -top-8 -left-8 -z-10 size-40 rounded-full bg-warning opacity-80 blur-2xl" />
    <div aria-hidden="true" class="absolute -right-6 -bottom-10 -z-10 size-44 rounded-full bg-destructive opacity-70 blur-2xl" />
    <ElfMenubar glass>
      <ElfMenubarMenu>
        <ElfMenubarTrigger>File</ElfMenubarTrigger>
        <ElfMenubarContent glass>
          <ElfMenubarItem>New lesson</ElfMenubarItem>
          <ElfMenubarItem>Save</ElfMenubarItem>
          <ElfMenubarSeparator />
          <ElfMenubarItem disabled>
            Print
          </ElfMenubarItem>
        </ElfMenubarContent>
      </ElfMenubarMenu>
      <ElfMenubarMenu>
        <ElfMenubarTrigger>Edit</ElfMenubarTrigger>
        <ElfMenubarContent glass>
          <ElfMenubarItem>Undo</ElfMenubarItem>
          <ElfMenubarItem>Redo</ElfMenubarItem>
          <ElfMenubarSeparator />
          <ElfMenubarItem variant="destructive">
            Clear all
          </ElfMenubarItem>
        </ElfMenubarContent>
      </ElfMenubarMenu>
    </ElfMenubar>
  </div>
</template>
