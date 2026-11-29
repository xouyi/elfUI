<script setup lang="ts">
import type { SiteTheme } from '~/composables/useSiteTheme'

// A select rather than a row of buttons, so the picker stays compact however many themes ship. The trigger renders the label
// itself (not ElfSelectValue) so the prerendered HTML already shows the active theme.
const props = defineProps<{ modelValue: SiteTheme, label?: string, compact?: boolean }>()
const emit = defineEmits<{ 'update:modelValue': [theme: SiteTheme] }>()

const current = computed(() => siteThemes.find(t => t.value === props.modelValue) ?? siteThemes[0]!)
</script>

<template>
  <ElfSelect :model-value="modelValue" @update:model-value="emit('update:modelValue', $event as SiteTheme)">
    <ElfSelectTrigger size="sm" :aria-label="`${label ?? 'Theme'}: ${current.label}`" class="gap-2 text-xs" :class="compact ? 'w-32' : 'w-40'">
      <span class="flex min-w-0 items-center gap-2">
        <span class="size-2.5 shrink-0 rounded-badge ring-1 ring-border" :style="{ background: current.swatch }" aria-hidden="true" />
        <span class="truncate">{{ current.label }}</span>
      </span>
    </ElfSelectTrigger>
    <ElfSelectContent align="end">
      <ElfSelectItem v-for="t in siteThemes" :key="t.value" :value="t.value" class="text-xs">
        <span class="flex items-center gap-2">
          <span class="size-2.5 shrink-0 rounded-badge ring-1 ring-border" :style="{ background: t.swatch }" aria-hidden="true" />
          {{ t.label }}
        </span>
      </ElfSelectItem>
    </ElfSelectContent>
  </ElfSelect>
</template>
