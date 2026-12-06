<script setup lang="ts">
import { Eye, EyeOff } from '@lucide/vue'

defineProps<{ autocomplete?: string, placeholder?: string }>()
const model = defineModel<string>({ required: true })
const shown = ref(false)
</script>

<template>
  <ElfInputGroup>
    <ElfFieldControl>
      <ElfInput v-model="model" :type="shown ? 'text' : 'password'" :autocomplete="autocomplete" :placeholder="placeholder" />
    </ElfFieldControl>
    <ElfInputGroupAddon align="end">
      <ElfInputGroupButton size="icon-xs" :aria-label="shown ? 'Hide password' : 'Show password'" :aria-pressed="shown" @click="shown = !shown">
        <EyeOff v-if="shown" aria-hidden="true" />
        <Eye v-else aria-hidden="true" />
      </ElfInputGroupButton>
    </ElfInputGroupAddon>
  </ElfInputGroup>
</template>
