<script setup lang="ts">
import { ElfRating } from '@xouyi/elfui'
import { ref } from 'vue'

const rating = ref(3.5)
</script>

<template>
  <div class="grid gap-2">
    <ElfRating v-model="rating" allow-half aria-label="Scouting score" />
    <p class="text-sm text-muted-foreground">
      Score: {{ rating }}
    </p>
  </div>
</template>
