<script setup lang="ts">
import { ElfThemeSwitcher } from '@xouyi/elfui'
</script>

<template>
  <ElfThemeSwitcher variant="buttons" :themes="['elf', 'woodelf']" :labels="{ elf: 'Dark', woodelf: 'Light' }" />
</template>
