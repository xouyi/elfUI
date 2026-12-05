<script setup lang="ts">
import { ElfCodeBlock } from '@xouyi/elfui'

const code = `<script setup lang="ts">
import { ref } from 'vue'

const count = ref(0)
<\/script>

<template>
  <button @click="count++">Clicked {{ count }} times</button>
</template>`
</script>

<template>
  <ElfCodeBlock class="w-full max-w-xl" :code="code" lang="vue" filename="Counter.vue" />
</template>
