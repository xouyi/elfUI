<script setup lang="ts">
import { ElfCodeBlockTabs } from '@xouyi/elfui'

const files = [
  { filename: 'nuxt.config.ts', lang: 'ts', code: `export default defineNuxtConfig({\n  modules: ['@xouyi/elfui/nuxt'],\n})` },
  { filename: 'app.vue', lang: 'vue', code: `<template>\n  <ElfButton>Hello</ElfButton>\n</template>` },
  { filename: 'package.json', lang: 'json', code: `{\n  "dependencies": {\n    "@xouyi/elfui": "latest"\n  }\n}` },
]
</script>

<template>
  <ElfCodeBlockTabs class="w-full max-w-xl" :files="files" label="Project files" line-numbers />
</template>
