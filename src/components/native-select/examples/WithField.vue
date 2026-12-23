<script setup lang="ts">
import { ElfButton, ElfField, ElfFieldControl, ElfNativeSelect, ElfNativeSelectOption } from '@xouyi/elfui'
import { ref } from 'vue'

const branch = ref('')
const submitted = ref(false)
</script>

<template>
  <form class="grid w-full max-w-xs gap-5" novalidate @submit.prevent="submitted = true">
    <ElfField
      label="Pickup branch"
      description="Reserved books wait there for a week."
      required
      :error="submitted && !branch ? 'Choose a branch.' : ''"
    >
      <ElfFieldControl>
        <ElfNativeSelect v-model="branch" name="branch">
          <ElfNativeSelectOption value="">
            Choose a branch
          </ElfNativeSelectOption>
          <ElfNativeSelectOption value="harbour">
            Harbour
          </ElfNativeSelectOption>
          <ElfNativeSelectOption value="old-town">
            Old Town
          </ElfNativeSelectOption>
        </ElfNativeSelect>
      </ElfFieldControl>
    </ElfField>
    <ElfButton type="submit" class="w-fit">
      Reserve
    </ElfButton>
  </form>
</template>
