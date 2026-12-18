<script setup lang="ts">
import { ElfButton, useToast } from '@xouyi/elfui'

const { toast } = useToast()
</script>

<template>
  <div class="flex flex-wrap gap-2">
    <ElfButton variant="outline" @click="toast('New message', { description: 'Mentor Aylin replied to your post.' })">
      Default
    </ElfButton>
    <ElfButton variant="outline" @click="toast.success('Schedule saved')">
      Success
    </ElfButton>
    <ElfButton variant="outline" @click="toast.warning('Locker 3 is full', { description: 'Empty it before the next class.' })">
      Warning
    </ElfButton>
    <ElfButton variant="outline" @click="toast.info('Bookings sync at 18:00')">
      Info
    </ElfButton>
    <ElfButton variant="outline" @click="toast.error('Save failed', { description: 'The schedule could not be saved.' })">
      Destructive
    </ElfButton>
  </div>
</template>
