<script setup lang="ts">
import { ElfConfigProvider, ElfSimplePagination, ElfSpinner } from '@xouyi/elfui'
</script>

<template>
  <ElfConfigProvider locale="tr">
    <div class="flex w-full max-w-md flex-col gap-4">
      <ElfSpinner />
      <ElfSimplePagination :total="50" :items-per-page="10" :default-page="2" />
    </div>
  </ElfConfigProvider>
</template>
