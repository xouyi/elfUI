<script setup lang="ts">
import { ElfCommand, ElfCommandEmpty, ElfCommandGroup, ElfCommandInput, ElfCommandItem, ElfCommandList } from '@xouyi/elfui'
import { Calendar, ClipboardList, Users } from '@lucide/vue'
</script>

<template>
  <div class="relative isolate w-full max-w-xl min-h-72 overflow-hidden rounded-xl p-6">
    <div aria-hidden="true" class="absolute inset-0 -z-10 bg-linear-to-br from-primary via-accent to-success" />
    <div aria-hidden="true" class="absolute -top-8 -left-8 -z-10 size-40 rounded-full bg-warning opacity-80 blur-2xl" />
    <div aria-hidden="true" class="absolute -right-6 -bottom-10 -z-10 size-44 rounded-full bg-destructive opacity-70 blur-2xl" />
    <ElfCommand glass class="w-full max-w-xs">
      <ElfCommandInput />
      <ElfCommandList>
        <ElfCommandEmpty />
        <ElfCommandGroup heading="Go to">
          <ElfCommandItem value="Schedule">
            <Calendar />
            Schedule
          </ElfCommandItem>
          <ElfCommandItem value="Roster">
            <Users />
            Roster
          </ElfCommandItem>
          <ElfCommandItem value="Gear checklist">
            <ClipboardList />
            Gear checklist
          </ElfCommandItem>
        </ElfCommandGroup>
      </ElfCommandList>
    </ElfCommand>
  </div>
</template>
