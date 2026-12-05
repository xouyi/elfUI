<script setup lang="ts">
import { ElfInput, ElfInputGroup, ElfInputGroupAddon, ElfInputGroupButton } from '@xouyi/elfui'
import { Check, Copy } from '@lucide/vue'
import { ref } from 'vue'

const url = 'https://xouyi.github.io/elfUI'
const copied = ref(false)

async function copy() {
  try {
    await navigator.clipboard.writeText(url)
  }
  catch {
    // The clipboard can be unavailable (insecure context); the feedback below is still shown.
  }
  copied.value = true
}
</script>

<template>
  <ElfInputGroup class="max-w-sm">
    <ElfInput :model-value="url" readonly aria-label="Share link" />
    <ElfInputGroupAddon align="end">
      <ElfInputGroupButton size="icon-xs" :aria-label="copied ? 'Copied' : 'Copy link'" @click="copy">
        <Check v-if="copied" aria-hidden="true" />
        <Copy v-else aria-hidden="true" />
      </ElfInputGroupButton>
    </ElfInputGroupAddon>
  </ElfInputGroup>
</template>
