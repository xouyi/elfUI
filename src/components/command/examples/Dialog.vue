<script setup lang="ts">
import { ElfButton, ElfCommandDialog, ElfCommandEmpty, ElfCommandGroup, ElfCommandInput, ElfCommandItem, ElfCommandList, ElfCommandShortcut, ElfKbd } from '@xouyi/elfui'
import { Calendar, ClipboardList, Users } from '@lucide/vue'
import { useEventListener } from '@vueuse/core'
import { ref } from 'vue'

const open = ref(false)
const last = ref('')

useEventListener('keydown', (event: KeyboardEvent) => {
  if (event.key.toLowerCase() === 'k' && (event.metaKey || event.ctrlKey)) {
    event.preventDefault()
    open.value = !open.value
  }
})

function run(name: string) {
  last.value = name
  open.value = false
}
</script>

<template>
  <div class="grid gap-3">
    <ElfButton variant="outline" class="w-fit" aria-haspopup="dialog" @click="open = true">
      Open command menu
      <ElfKbd>Ctrl K</ElfKbd>
    </ElfButton>
    <p class="text-sm text-muted-foreground" role="status">
      {{ last ? `Ran: ${last}.` : 'Press Ctrl K or Cmd K.' }}
    </p>
    <ElfCommandDialog v-model:open="open">
      <ElfCommandInput />
      <ElfCommandList>
        <ElfCommandEmpty />
        <ElfCommandGroup heading="Go to">
          <ElfCommandItem value="Schedule" @select="run('Schedule')">
            <Calendar />
            Schedule
            <ElfCommandShortcut>G S</ElfCommandShortcut>
          </ElfCommandItem>
          <ElfCommandItem value="Roster" @select="run('Roster')">
            <Users />
            Roster
            <ElfCommandShortcut>G R</ElfCommandShortcut>
          </ElfCommandItem>
          <ElfCommandItem value="Gear checklist" @select="run('Gear checklist')">
            <ClipboardList />
            Gear checklist
            <ElfCommandShortcut>G P</ElfCommandShortcut>
          </ElfCommandItem>
        </ElfCommandGroup>
      </ElfCommandList>
    </ElfCommandDialog>
  </div>
</template>
