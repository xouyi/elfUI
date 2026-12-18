<script setup lang="ts">
import { ElfButton, ElfField, ElfFieldControl, ElfTagsInput } from '@xouyi/elfui'
import { ref } from 'vue'

const tags = ref(['hiking', 'photography'])
const submitted = ref('')

function onSubmit(event: Event) {
  const data = new FormData(event.target as HTMLFormElement)
  // Reka submits one field per tag: tags[0], tags[1], ...
  submitted.value = [...data.entries()].filter(([key]) => key.startsWith('tags[')).map(([, value]) => String(value)).join(',')
}
</script>

<template>
  <form class="flex w-full max-w-sm flex-col gap-4" @submit.prevent="onSubmit">
    <ElfField label="Tags" description="Shown on your public profile." :error="tags.length === 0 ? 'Add at least one tag.' : undefined">
      <ElfFieldControl>
        <ElfTagsInput v-model="tags" name="tags" />
      </ElfFieldControl>
    </ElfField>
    <div class="flex items-center gap-3">
      <ElfButton type="submit">
        Save
      </ElfButton>
      <span v-if="submitted" class="text-sm text-muted-foreground">Submitted: {{ submitted }}</span>
    </div>
  </form>
</template>
