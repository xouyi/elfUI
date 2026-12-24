<script setup lang="ts">
import type { CodeBlockTabsProps } from './index'
import { computed } from 'vue'
import { useVModel } from '@vueuse/core'
import { glassClasses } from '../../lib/glass'
import { cn } from '../../lib/utils'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '../tabs'
import CodeBlock from './CodeBlock.vue'

const props = defineProps<CodeBlockTabsProps>()
const emits = defineEmits<{
  /** Emitted with the file name of the newly selected tab. */
  (e: 'update:modelValue', value: string): void
}>()

const model = useVModel(props, 'modelValue', emits, { passive: true, defaultValue: props.defaultValue ?? props.files[0]?.filename })
const selected = computed({
  get: () => model.value ?? props.files[0]?.filename,
  set: (value: string) => (model.value = value),
})
</script>

<template>
  <Tabs
    v-model="selected"
    data-slot="code-block-tabs"
    data-elf-corner="md"
    :data-glass="props.glass ? '' : undefined"
    :class="cn('group/code gap-0 overflow-hidden rounded-lg border bg-card', props.glass && glassClasses, props.class)"
  >
    <TabsList
      :aria-label="props.label"
      class="h-auto w-full justify-start gap-1 overflow-x-auto rounded-none border-b bg-muted p-1 group-data-[glass]/code:bg-foreground/5"
    >
      <TabsTrigger
        v-for="file in props.files"
        :key="file.filename"
        :value="file.filename"
        class="h-8 flex-none px-3 font-mono text-xs"
      >
        {{ file.filename }}
      </TabsTrigger>
    </TabsList>
    <TabsContent v-for="file in props.files" :key="file.filename" :value="file.filename" class="rounded-none">
      <CodeBlock
        :code="file.code"
        :lang="file.lang"
        :header="false"
        :line-numbers="props.lineNumbers"
        :wrap="props.wrap"
        :max-height="props.maxHeight"
        class="rounded-none border-0 bg-transparent"
      />
    </TabsContent>
  </Tabs>
</template>
