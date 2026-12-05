<script setup lang="ts">
import { ElfAutocomplete } from '@xouyi/elfui'
import { onBeforeUnmount, ref, watch } from 'vue'

const teams = ['Novatron Robotics', 'Nova Gears', 'Northern Lights', 'Neon Wrench', 'Night Owls', 'Nuts and Bolts']

let debounceTimer: ReturnType<typeof setTimeout> | undefined
let searchTimer: ReturnType<typeof setTimeout> | undefined

// A pretend search API that answers after 300 ms. Replace it with your own fetch.
function search(query: string): Promise<string[]> {
  return new Promise((resolve) => {
    searchTimer = setTimeout(() => resolve(teams.filter(name => name.toLowerCase().includes(query.toLowerCase()))), 300)
  })
}

const query = ref('')
const results = ref<string[]>([])
const loading = ref(false)
let latest = 0

// Debounce the typing, then ignore answers that arrive after a newer request.
watch(query, (value) => {
  clearTimeout(debounceTimer)
  const id = ++latest
  if (!value.trim()) {
    results.value = []
    loading.value = false
    return
  }
  loading.value = true
  debounceTimer = setTimeout(async () => {
    const found = await search(value)
    if (id === latest) {
      results.value = found
      loading.value = false
    }
  }, 250)
})

onBeforeUnmount(() => {
  clearTimeout(debounceTimer)
  clearTimeout(searchTimer)
})
</script>

<template>
  <div class="w-full max-w-xs">
    <ElfAutocomplete
      v-model="query"
      :suggestions="results"
      :loading="loading"
      ignore-filter
      placeholder="Search teams"
      aria-label="Search teams"
    />
  </div>
</template>
