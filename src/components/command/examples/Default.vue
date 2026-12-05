<script setup lang="ts">
import { ElfCommand, ElfCommandEmpty, ElfCommandInput, ElfCommandItem, ElfCommandList } from '@xouyi/elfui'
import { ref } from 'vue'

const pages = ['Schedule', 'Roster', 'Pit checklist', 'Scouting reports', 'Inventory']
const chosen = ref('')
</script>

<template>
  <div class="grid w-full max-w-sm gap-2">
    <ElfCommand class="border">
      <ElfCommandInput />
      <ElfCommandList>
        <ElfCommandEmpty />
        <ElfCommandItem v-for="page in pages" :key="page" :value="page" @select="chosen = page">
          {{ page }}
        </ElfCommandItem>
      </ElfCommandList>
    </ElfCommand>
    <p class="text-sm text-muted-foreground" role="status">
      {{ chosen ? `Opened ${chosen}.` : 'Nothing opened yet.' }}
    </p>
  </div>
</template>
