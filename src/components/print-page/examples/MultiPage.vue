<script setup lang="ts">
import { ElfPrintPage } from '@xouyi/elfui'
</script>

<template>
  <div class="grid w-[44rem] max-w-full gap-6">
    <ElfPrintPage v-for="page in 2" :key="page" size="a4" label="Season report" page-numbers :page="page" :pages="2">
      <template #header>
        <p class="border-b pb-2 text-sm text-muted-foreground">
          Season report, sample
        </p>
      </template>
      <h2 class="text-xl font-semibold">
        {{ page === 1 ? 'Summary' : 'Next steps' }}
      </h2>
      <p class="mt-2 text-sm">
        {{ page === 1 ? 'Each sheet is its own element: it breaks onto a new printed page and carries its own number.' : 'The last sheet does not add a blank page after it.' }}
      </p>
    </ElfPrintPage>
  </div>
</template>
