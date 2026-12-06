<script setup lang="ts">
import { notificationSettings } from './data'

const props = defineProps<{ glass: boolean }>()

const settings = reactive(Object.fromEntries(notificationSettings.map(s => [s.id, s.email])))
const push = ref(true)

function onChange(title: string, on: boolean) {
  toast(`${title}: ${on ? 'on' : 'off'}`)
}
</script>

<template>
  <ElfCard :glass="props.glass">
    <ElfCardHeader>
      <ElfCardTitle as="h2">
        Notifications
      </ElfCardTitle>
      <ElfCardDescription>Choose which emails you get. Changes save automatically.</ElfCardDescription>
    </ElfCardHeader>
    <ElfCardContent class="grid gap-1">
      <template v-for="(s, i) in notificationSettings" :key="s.id">
        <ElfSeparator v-if="i > 0" class="my-3" />
        <ElfField>
          <div class="flex items-start justify-between gap-4">
            <div class="grid gap-1">
              <ElfFieldLabel>{{ s.title }}</ElfFieldLabel>
              <ElfFieldDescription>{{ s.description }}</ElfFieldDescription>
            </div>
            <ElfFieldControl>
              <ElfSwitch v-model="settings[s.id]" @update:model-value="onChange(s.title, Boolean($event))" />
            </ElfFieldControl>
          </div>
        </ElfField>
      </template>
      <ElfSeparator class="my-3" />
      <ElfField>
        <div class="flex items-start justify-between gap-4">
          <div class="grid gap-1">
            <ElfFieldLabel>Push notifications</ElfFieldLabel>
            <ElfFieldDescription>Show alerts in your browser while Elfstream is open.</ElfFieldDescription>
          </div>
          <ElfFieldControl>
            <ElfSwitch v-model="push" @update:model-value="onChange('Push notifications', Boolean($event))" />
          </ElfFieldControl>
        </div>
      </ElfField>
    </ElfCardContent>
  </ElfCard>
</template>
