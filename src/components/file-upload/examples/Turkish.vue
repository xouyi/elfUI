<script setup lang="ts">
import { ElfConfigProvider, ElfFileUpload } from '@xouyi/elfui'
import { ref } from 'vue'

const files = ref<File[]>([])
</script>

<template>
  <ElfConfigProvider locale="tr">
    <div class="w-full max-w-md">
      <ElfFileUpload v-model="files" multiple :max-size="1024 * 1024">
        En fazla 1 MB
      </ElfFileUpload>
    </div>
  </ElfConfigProvider>
</template>
