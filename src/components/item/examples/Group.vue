<script setup lang="ts">
import { BookOpen } from '@lucide/vue'
import { ElfItem, ElfItemContent, ElfItemDescription, ElfItemGroup, ElfItemMedia, ElfItemSeparator, ElfItemTitle } from '@xouyi/elfui'

const books = [
  { title: 'A Field Guide to Coastal Birds', due: 'Due 4 May' },
  { title: 'The Bread Baker’s Almanac', due: 'Due 9 May' },
  { title: 'Walking the Old Railway Lines', due: 'Due 12 May' },
]
</script>

<template>
  <ElfItemGroup aria-label="Borrowed books" class="max-w-md">
    <template v-for="(book, index) in books" :key="book.title">
      <ElfItemSeparator v-if="index" />
      <ElfItem>
        <ElfItemMedia variant="icon">
          <BookOpen aria-hidden="true" />
        </ElfItemMedia>
        <ElfItemContent>
          <ElfItemTitle>{{ book.title }}</ElfItemTitle>
          <ElfItemDescription>{{ book.due }}</ElfItemDescription>
        </ElfItemContent>
      </ElfItem>
    </template>
  </ElfItemGroup>
</template>
