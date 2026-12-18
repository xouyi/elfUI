<script setup lang="ts">
import { ElfCommand, ElfCommandEmpty, ElfCommandGroup, ElfCommandInput, ElfCommandItem, ElfCommandList, ElfConfigProvider } from '@xouyi/elfui'
import { Calendar, ClipboardList, Users } from '@lucide/vue'
</script>

<template>
  <ElfConfigProvider locale="tr">
    <ElfCommand class="w-full max-w-sm border">
      <ElfCommandInput />
      <ElfCommandList label="Komutlar">
        <ElfCommandEmpty />
        <ElfCommandGroup heading="Git">
          <ElfCommandItem value="Takvim">
            <Calendar />
            Takvim
          </ElfCommandItem>
          <ElfCommandItem value="Üye listesi">
            <Users />
            Üye listesi
          </ElfCommandItem>
          <ElfCommandItem value="Ekipman kontrol listesi">
            <ClipboardList />
            Ekipman kontrol listesi
          </ElfCommandItem>
        </ElfCommandGroup>
      </ElfCommandList>
    </ElfCommand>
  </ElfConfigProvider>
</template>
