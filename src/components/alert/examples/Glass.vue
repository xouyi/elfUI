<script setup lang="ts">
import { ElfAlert, ElfAlertDescription, ElfAlertTitle } from '@xouyi/elfui'
</script>

<template>
  <div class="relative isolate w-full max-w-xl overflow-hidden rounded-xl p-6">
    <div aria-hidden="true" class="absolute inset-0 -z-10 bg-linear-to-br from-primary via-accent to-success" />
    <div aria-hidden="true" class="absolute -top-8 -left-8 -z-10 size-40 rounded-full bg-warning opacity-80 blur-2xl" />
    <div aria-hidden="true" class="absolute -right-6 -bottom-10 -z-10 size-44 rounded-full bg-destructive opacity-70 blur-2xl" />
    <div class="grid gap-3">
      <ElfAlert glass>
        <ElfAlertTitle>Heads up</ElfAlertTitle>
        <ElfAlertDescription>Registration opens next week.</ElfAlertDescription>
      </ElfAlert>
      <ElfAlert variant="success" glass>
        <ElfAlertTitle>Inspection passed</ElfAlertTitle>
        <ElfAlertDescription>You can queue for your first match.</ElfAlertDescription>
      </ElfAlert>
      <ElfAlert variant="warning" glass>
        <ElfAlertTitle>Battery 3 is low</ElfAlertTitle>
        <ElfAlertDescription>Swap it before the next match.</ElfAlertDescription>
      </ElfAlert>
      <ElfAlert variant="destructive" glass>
        <ElfAlertTitle>Could not save</ElfAlertTitle>
        <ElfAlertDescription>Check your connection and try again.</ElfAlertDescription>
      </ElfAlert>
    </div>
  </div>
</template>
