<script setup lang="ts">
import { themeLabels } from './data'

const props = defineProps<{ glass: boolean }>()
const glassOn = defineModel<boolean>('glassOn', { required: true })

const { theme, themes, setTheme } = useElfTheme()
const choose = (value: unknown) => {
  if (typeof value === 'string') setTheme(value as typeof theme.value)
}
</script>

<template>
  <ElfCard :glass="props.glass">
    <ElfCardHeader>
      <ElfCardTitle as="h2">
        Appearance
      </ElfCardTitle>
      <ElfCardDescription>Pick a theme. It applies to this whole page right away.</ElfCardDescription>
    </ElfCardHeader>
    <ElfCardContent class="grid gap-6">
      <ElfRadioGroup :model-value="theme" aria-label="Theme" class="grid grid-cols-2 gap-3 sm:grid-cols-3 xl:grid-cols-5" @update:model-value="choose">
        <label
          v-for="name in themes"
          :key="name"
          :data-theme="name"
          class="relative grid cursor-pointer gap-2 border bg-background p-3 text-foreground transition-colors has-[:checked]:border-primary has-[:checked]:ring-2 has-[:checked]:ring-primary/40 has-[:focus-visible]:ring-3 has-[:focus-visible]:ring-ring/50 rounded-lg"
        >
          <span class="flex gap-1.5" aria-hidden="true">
            <span class="h-6 flex-1 rounded-sm bg-primary" />
            <span class="h-6 w-6 rounded-sm bg-secondary" />
            <span class="h-6 w-6 rounded-sm bg-accent" />
          </span>
          <span class="flex items-center gap-2 text-sm font-medium">
            <ElfRadioGroupItem :value="name" :aria-label="`${themeLabels[name] ?? name} theme`" />
            {{ themeLabels[name] ?? name }}
          </span>
        </label>
      </ElfRadioGroup>

      <ElfSeparator />

      <ElfField>
        <div class="flex items-start justify-between gap-4">
          <div class="grid gap-1">
            <ElfFieldLabel>Glass surfaces</ElfFieldLabel>
            <ElfFieldDescription>Frosted cards and a soft background on this page.</ElfFieldDescription>
          </div>
          <ElfFieldControl>
            <ElfSwitch v-model="glassOn" />
          </ElfFieldControl>
        </div>
      </ElfField>
    </ElfCardContent>
  </ElfCard>
</template>
