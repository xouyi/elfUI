<script setup lang="ts">
import {
  ElfContextMenu,
  ElfContextMenuContent,
  ElfContextMenuItem,
  ElfContextMenuLabel,
  ElfContextMenuSeparator,
  ElfContextMenuTrigger,
} from '@xouyi/elfui'
</script>

<template>
  <div class="relative isolate w-full max-w-xl min-h-60 overflow-hidden rounded-xl p-6">
    <div aria-hidden="true" class="absolute inset-0 -z-10 bg-linear-to-br from-primary via-accent to-success" />
    <div aria-hidden="true" class="absolute -top-8 -left-8 -z-10 size-40 rounded-full bg-warning opacity-80 blur-2xl" />
    <div aria-hidden="true" class="absolute -right-6 -bottom-10 -z-10 size-44 rounded-full bg-destructive opacity-70 blur-2xl" />
    <ElfContextMenu>
      <ElfContextMenuTrigger as-child>
        <div
          role="group"
          aria-label="Document card. Press Shift+F10 or the context menu key for actions."
          tabindex="0"
          class="flex h-32 w-full max-w-sm items-center justify-center rounded-md border border-dashed border-foreground/60 bg-card p-4 text-center text-sm text-card-foreground outline-none focus-visible:border-ring focus-visible:ring-3 focus-visible:ring-ring/50"
        >
          Right-click, long-press, or focus and press Shift+F10
        </div>
      </ElfContextMenuTrigger>
      <ElfContextMenuContent glass class="w-56">
        <ElfContextMenuLabel>Quarterly report</ElfContextMenuLabel>
        <ElfContextMenuItem>Open</ElfContextMenuItem>
        <ElfContextMenuItem>Rename</ElfContextMenuItem>
        <ElfContextMenuSeparator />
        <ElfContextMenuItem variant="destructive">
          Delete
        </ElfContextMenuItem>
      </ElfContextMenuContent>
    </ElfContextMenu>
  </div>
</template>
