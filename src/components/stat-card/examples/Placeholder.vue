<script setup lang="ts">
import { ElfStatCard } from '@xouyi/elfui'
</script>

<template>
  <div class="grid w-full max-w-xl gap-4 sm:grid-cols-2">
    <ElfStatCard label="Matches scouted" value="24" hint="sample value" placeholder />
    <ElfStatCard label="Parts in stock" value="1,284" hint="counted on 10 March 2026" />
  </div>
</template>
