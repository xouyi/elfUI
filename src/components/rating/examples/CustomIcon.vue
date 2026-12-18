<script setup lang="ts">
import { ElfRating } from '@xouyi/elfui'
import { Heart } from '@lucide/vue'
</script>

<template>
  <ElfRating :default-value="3" :max="5" aria-label="Favourite recipe">
    <template #icon="{ active }">
      <Heart :stroke-width="1.5" :class="active ? 'fill-current' : ''" />
    </template>
  </ElfRating>
</template>
