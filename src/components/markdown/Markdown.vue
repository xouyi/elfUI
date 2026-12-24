<script setup lang="ts">
import type { MarkdownProps } from './index'
import type { MarkdownRenderer } from './markdown'
import { useResizeObserver } from '@vueuse/core'
import { computed, nextTick, onMounted, ref, shallowRef, watch } from 'vue'
import { glassClasses } from '../../lib/glass'
import { cn } from '../../lib/utils'
import { CodeBlock } from '../code-block'
import { loadMarkdownRenderer } from './markdown'

const props = defineProps<MarkdownProps>()

defineSlots<{
  /** Replaces the rendering of a fenced code block when `codeBlock` is on. */
  code?: (props: { code: string, lang: string, filename?: string }) => unknown
}>()

// The parser is loaded on demand, so the server and the first client render show the plain source (identical on both
// sides, no hydration mismatch) and the rendered Markdown replaces it after mount.
const renderer = shallowRef<MarkdownRenderer | null>(null)
const mounted = ref(false)
let request = 0

async function load() {
  const id = ++request
  try {
    const loaded = await loadMarkdownRenderer({ html: props.html, sanitize: props.sanitize })
    if (id === request) renderer.value = loaded
  }
  catch {
    if (id === request) renderer.value = null
  }
}
onMounted(() => {
  mounted.value = true
  void load()
})
watch(() => [props.html, props.sanitize], () => {
  if (mounted.value) void load()
})

const segments = computed(() => {
  if (!renderer.value) return null
  if (props.codeBlock) return renderer.value.segments(props.source)
  return [{ type: 'html' as const, html: renderer.value.render(props.source) }]
})

// Wide tables scroll inside their container; the container joins the tab order only while it overflows.
const root = ref<HTMLElement>()
function measureTables() {
  for (const table of root.value?.querySelectorAll<HTMLElement>('.elf-md-table') ?? []) {
    if (table.scrollWidth > table.clientWidth + 1) table.setAttribute('tabindex', '0')
    else table.removeAttribute('tabindex')
  }
}
watch(segments, () => nextTick(measureTables), { flush: 'post' })
useResizeObserver(root, measureTables)
</script>

<template>
  <div
    ref="root"
    data-slot="markdown"
    :data-elf-corner="props.glass ? 'md' : undefined"
    :data-glass="props.glass ? '' : undefined"
    :class="cn('elf-prose', props.glass && [glassClasses, 'rounded-lg p-4'], props.class)"
  >
    <template v-if="segments">
      <template v-for="(segment, index) in segments" :key="index">
        <!-- eslint-disable-next-line vue/no-v-html -- the HTML comes from the parser and is escaped or sanitized -->
        <div v-if="segment.type === 'html'" data-slot="markdown-html" v-html="segment.html" />
        <slot v-else name="code" v-bind="segment">
          <CodeBlock :code="segment.code" :lang="segment.lang || undefined" :filename="segment.filename" class="my-4" />
        </slot>
      </template>
    </template>
    <div v-else data-slot="markdown-source" class="whitespace-pre-wrap">
      {{ props.source }}
    </div>
  </div>
</template>
