<script setup lang="ts">
import { ElfCodeBlock } from '@xouyi/elfui'

const code = `const drive = new SwerveDrive({
  modules: 4,
  maxSpeed: 4.5,
  gyro: 'navx',
})

drive.setHeading(0)
drive.enable()`
</script>

<template>
  <ElfCodeBlock class="w-full max-w-xl" :code="code" lang="ts" filename="robot.ts" line-numbers :highlight-lines="[2, '4-6']" />
</template>
