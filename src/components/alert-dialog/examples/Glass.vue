<script setup lang="ts">
import { ElfAlertDialog, ElfAlertDialogAction, ElfAlertDialogCancel, ElfAlertDialogContent, ElfAlertDialogDescription, ElfAlertDialogFooter, ElfAlertDialogHeader, ElfAlertDialogTitle, ElfAlertDialogTrigger, ElfButton } from '@xouyi/elfui'
</script>

<template>
  <div class="relative isolate flex min-h-64 w-full max-w-xl items-center justify-center gap-3 overflow-hidden rounded-xl p-6">
    <div aria-hidden="true" class="absolute inset-0 -z-10 bg-linear-to-br from-primary via-accent to-success" />
    <div aria-hidden="true" class="absolute -top-8 -left-8 -z-10 size-40 rounded-full bg-warning opacity-80 blur-2xl" />
    <div aria-hidden="true" class="absolute -right-6 -bottom-10 -z-10 size-44 rounded-full bg-destructive opacity-70 blur-2xl" />
    <ElfAlertDialog>
      <ElfAlertDialogTrigger as-child>
        <ElfButton glass>
          Reset layout
        </ElfButton>
      </ElfAlertDialogTrigger>
      <ElfAlertDialogContent glass>
        <ElfAlertDialogHeader>
          <ElfAlertDialogTitle>Reset the layout?</ElfAlertDialogTitle>
          <ElfAlertDialogDescription>Custom column widths are cleared.</ElfAlertDialogDescription>
        </ElfAlertDialogHeader>
        <ElfAlertDialogFooter>
          <ElfAlertDialogCancel>Cancel</ElfAlertDialogCancel>
          <ElfAlertDialogAction>Reset</ElfAlertDialogAction>
        </ElfAlertDialogFooter>
      </ElfAlertDialogContent>
    </ElfAlertDialog>
  </div>
</template>
