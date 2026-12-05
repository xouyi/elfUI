<script setup lang="ts">
import { ElfRating } from '@xouyi/elfui'
import { ref } from 'vue'

const rating = ref(3)
</script>

<template>
  <div class="grid gap-2">
    <ElfRating v-model="rating" aria-label="Match experience" hoverable />
    <p class="text-sm text-muted-foreground">
      You rated this event {{ rating }} out of 5.
    </p>
  </div>
</template>
