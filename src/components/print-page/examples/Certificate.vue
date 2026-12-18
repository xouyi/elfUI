<script setup lang="ts">
import { ElfPrintPage } from '@xouyi/elfui'
</script>

<template>
  <div class="w-[44rem] max-w-full">
    <ElfPrintPage size="letter" orientation="landscape" margin="16mm" label="Certificate of completion">
      <div class="grid min-h-[110mm] place-content-center gap-4 text-center">
        <p class="text-sm tracking-widest text-muted-foreground uppercase">
          Certificate of completion
        </p>
        <p class="text-4xl font-semibold">
          Sample Member
        </p>
        <p class="mx-auto max-w-prose text-muted-foreground">
          completed the course Safe workshop practice. This certificate is a sample for the documentation.
        </p>
      </div>
      <template #footer>
        Riverside Pottery Studio
      </template>
    </ElfPrintPage>
  </div>
</template>
