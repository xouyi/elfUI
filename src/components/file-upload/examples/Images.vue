<script setup lang="ts">
import { ElfFileUpload } from '@xouyi/elfui'
import { ref } from 'vue'

const photos = ref<File[]>([])
</script>

<template>
  <div class="w-full max-w-md">
    <ElfFileUpload v-model="photos" accept="image/*" multiple>
      Product photos: PNG, JPG or WebP
    </ElfFileUpload>
  </div>
</template>
