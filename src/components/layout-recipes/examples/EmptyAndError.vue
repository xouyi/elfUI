<script setup lang="ts">
import { FileQuestion, SearchX } from '@lucide/vue'
import { ElfButton, ElfEmpty, ElfEmptyContent, ElfEmptyDescription, ElfEmptyHeader, ElfEmptyMedia, ElfEmptyTitle } from '@xouyi/elfui'
</script>

<template>
  <!-- One component serves "no results" inside a page and "not found" as a whole page: only the wrapper height differs. -->
  <div class="grid w-full gap-4 md:grid-cols-2">
    <ElfEmpty class="border">
      <ElfEmptyHeader>
        <ElfEmptyMedia variant="icon">
          <SearchX />
        </ElfEmptyMedia>
        <ElfEmptyTitle>No products found</ElfEmptyTitle>
        <ElfEmptyDescription>Nothing matches your filters. Clear them to see every product.</ElfEmptyDescription>
      </ElfEmptyHeader>
      <ElfEmptyContent>
        <ElfButton variant="outline">
          Clear filters
        </ElfButton>
      </ElfEmptyContent>
    </ElfEmpty>
    <ElfEmpty class="border">
      <ElfEmptyHeader>
        <ElfEmptyMedia variant="icon">
          <FileQuestion />
        </ElfEmptyMedia>
        <ElfEmptyTitle>404: page not found</ElfEmptyTitle>
        <ElfEmptyDescription>The page you are looking for moved or never existed.</ElfEmptyDescription>
      </ElfEmptyHeader>
      <ElfEmptyContent>
        <ElfButton as="a" href="#home">
          Back to the dashboard
        </ElfButton>
      </ElfEmptyContent>
    </ElfEmpty>
  </div>
</template>
