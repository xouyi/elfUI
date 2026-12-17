<script setup lang="ts">
import { ElfRankList } from '@xouyi/elfui'
import { ref } from 'vue'

const films = ref([
  { id: 'spirited-away', title: 'Spirited Away', year: 2001 },
  { id: 'the-godfather', title: 'The Godfather', year: 1972 },
  { id: 'paddington-2', title: 'Paddington 2', year: 2017 },
  { id: 'amelie', title: 'Amélie', year: 2001 },
  { id: 'wall-e', title: 'WALL-E', year: 2008 },
])
</script>

<template>
  <div class="w-full max-w-sm">
    <ElfRankList v-model="films" item-key="id" label="Favourite films, best first">
      <template #item="{ item }">
        {{ item.title }} <span class="text-muted-foreground tabular-nums">({{ item.year }})</span>
      </template>
    </ElfRankList>
  </div>
</template>
