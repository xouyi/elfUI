<script setup lang="ts">
import { ElfButton } from '@xouyi/elfui'
import { ref } from 'vue'

const saving = ref(false)

function save() {
  saving.value = true
  setTimeout(() => (saving.value = false), 2000)
}
</script>

<template>
  <div class="flex flex-wrap items-center gap-3">
    <ElfButton :loading="saving" @click="save">
      {{ saving ? 'Saving' : 'Save changes' }}
    </ElfButton>
    <ElfButton variant="outline" loading>
      Loading
    </ElfButton>
    <ElfButton variant="secondary" size="icon" loading aria-label="Refreshing">
      <svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M21 12a9 9 0 1 1-3-6.7" /></svg>
    </ElfButton>
  </div>
</template>
