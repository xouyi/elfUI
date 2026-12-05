<script setup lang="ts">
import { ElfCommand, ElfCommandEmpty, ElfCommandGroup, ElfCommandInput, ElfCommandItem, ElfCommandList, ElfCommandSeparator } from '@xouyi/elfui'
import { Calendar, ClipboardList, Settings, User, Wrench } from '@lucide/vue'
</script>

<template>
  <ElfCommand class="w-full max-w-sm border">
    <ElfCommandInput />
    <ElfCommandList>
      <ElfCommandEmpty />
      <ElfCommandGroup heading="Pages">
        <ElfCommandItem value="Schedule">
          <Calendar />
          Schedule
        </ElfCommandItem>
        <ElfCommandItem value="Pit checklist" :keywords="['robot', 'inspection']">
          <ClipboardList />
          Pit checklist
        </ElfCommandItem>
        <ElfCommandItem value="Tools">
          <Wrench />
          Tools
        </ElfCommandItem>
      </ElfCommandGroup>
      <ElfCommandSeparator />
      <ElfCommandGroup heading="Account">
        <ElfCommandItem value="Profile">
          <User />
          Profile
        </ElfCommandItem>
        <ElfCommandItem value="Settings">
          <Settings />
          Settings
        </ElfCommandItem>
        <ElfCommandItem value="Billing" disabled>
          Billing (unavailable)
        </ElfCommandItem>
      </ElfCommandGroup>
    </ElfCommandList>
  </ElfCommand>
</template>
