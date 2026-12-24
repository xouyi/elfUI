<script setup lang="ts">
import type { CodeBlockProps } from './index'
import type { CodeLine } from './highlight'
import { Check, Copy } from '@lucide/vue'
import { computed, onBeforeUnmount, onMounted, ref, shallowRef, watch } from 'vue'
import { useElfLocale } from '../../composables/use-elf-locale'
import { glassClasses } from '../../lib/glass'
import { cn } from '../../lib/utils'
import { Button } from '../button'
import { ScrollArea } from '../scroll-area'
import { highlightCode, parseLineRanges, plainLines } from './highlight'

const props = withDefaults(defineProps<CodeBlockProps>(), {
  copyable: true,
  header: true,
})
const emits = defineEmits<{
  /** Emitted with the code after it was copied to the clipboard. */
  (e: 'copy', code: string): void
}>()

defineSlots<{
  /** Extra controls in the header, before the copy button. */
  actions?: () => unknown
}>()

const { t } = useElfLocale()

// Plain, escaped lines render on the server and on the first client render (no layout shift, no hydration mismatch);
// Shiki tokens replace them after mount. Both use the same line structure, only the colours change.
const tokens = shallowRef<CodeLine[] | null>(null)
const lines = computed(() => tokens.value ?? plainLines(props.code))
const highlighted = computed(() => parseLineRanges(props.highlightLines))
const hasHeader = computed(() => props.header && !!(props.filename || props.lang))
const maxHeight = computed(() => typeof props.maxHeight === 'number' ? `${props.maxHeight}px` : props.maxHeight)

let run = 0
let mounted = false
async function highlight() {
  const id = ++run
  tokens.value = null
  if (!props.lang) return
  const result = await highlightCode(props.code, props.lang)
  if (id === run && mounted) tokens.value = result
}
onMounted(() => {
  mounted = true
  void highlight()
})
watch(() => [props.code, props.lang], () => {
  if (mounted) void highlight()
})

const copied = ref(false)
let timer: ReturnType<typeof setTimeout> | undefined

function legacyCopy(text: string): boolean {
  const area = document.createElement('textarea')
  area.value = text
  area.setAttribute('readonly', '')
  area.style.cssText = 'position:fixed;top:0;left:0;opacity:0'
  document.body.append(area)
  area.select()
  try {
    return document.execCommand('copy')
  }
  catch {
    return false
  }
  finally {
    area.remove()
  }
}

async function copy() {
  let done = false
  try {
    await navigator.clipboard.writeText(props.code)
    done = true
  }
  catch {
    done = legacyCopy(props.code)
  }
  if (!done) return
  copied.value = true
  emits('copy', props.code)
  clearTimeout(timer)
  timer = setTimeout(() => (copied.value = false), 2000)
}
onBeforeUnmount(() => clearTimeout(timer))

function fontStyleClass(style?: number) {
  if (!style || style < 0) return undefined
  return [style & 1 && 'italic', style & 2 && 'font-bold', style & 4 && 'underline'].filter(Boolean).join(' ') || undefined
}
</script>

<template>
  <div
    data-slot="code-block"
    data-elf-corner="md"
    :data-glass="props.glass ? '' : undefined"
    :data-highlighted="tokens ? '' : undefined"
    :class="cn('group/code relative min-w-0 overflow-hidden rounded-lg border bg-card text-sm text-card-foreground', props.glass && glassClasses, props.class)"
  >
    <div
      v-if="hasHeader"
      data-slot="code-block-header"
      class="flex min-h-10 items-center justify-between gap-2 border-b bg-muted py-1 pr-1.5 pl-3 group-data-[glass]/code:bg-foreground/5"
    >
      <div class="flex min-w-0 items-baseline gap-2">
        <span v-if="props.filename" data-slot="code-block-filename" class="truncate font-mono text-xs font-medium text-foreground">{{ props.filename }}</span>
        <span v-if="props.lang" data-slot="code-block-lang" class="shrink-0 font-mono text-xs text-muted-foreground uppercase">{{ props.lang }}</span>
      </div>
      <div data-slot="code-block-actions" class="flex shrink-0 items-center gap-1">
        <slot name="actions" />
        <Button
          v-if="props.copyable"
          type="button"
          variant="ghost"
          size="icon"
          data-slot="code-block-copy"
          class="size-7"
          :aria-label="props.copyLabel ?? t('copyCode')"
          @click="copy"
        >
          <Check v-if="copied" aria-hidden="true" />
          <Copy v-else aria-hidden="true" />
        </Button>
      </div>
    </div>
    <div v-else-if="props.copyable || $slots.actions" data-slot="code-block-actions" class="absolute top-1.5 right-1.5 z-10 flex items-center gap-1">
      <slot name="actions" />
      <Button
        v-if="props.copyable"
        type="button"
        variant="ghost"
        size="icon"
        data-slot="code-block-copy"
        class="size-7 bg-card/80"
        :aria-label="props.copyLabel ?? t('copyCode')"
        @click="copy"
      >
        <Check v-if="copied" aria-hidden="true" />
        <Copy v-else aria-hidden="true" />
      </Button>
    </div>
    <span data-slot="code-block-status" role="status" aria-live="polite" class="sr-only">{{ copied ? (props.copiedLabel ?? t('copied')) : '' }}</span>

    <ScrollArea
      :orientation="props.wrap ? 'vertical' : 'both'"
      :label="props.filename"
      :style="maxHeight ? { maxHeight } : undefined"
      :viewport-class="cn(maxHeight && 'max-h-[inherit]', props.wrap && '[&>div]:!block')"
    >
      <pre
        data-slot="code-block-pre"
        :class="cn('m-0 w-max min-w-full py-3 font-mono text-[0.8125rem] leading-6 text-(--elf-code-foreground)', props.wrap ? 'w-full whitespace-pre-wrap [overflow-wrap:anywhere]' : 'whitespace-pre', !hasHeader && props.copyable && 'pr-10')"
        :data-line-numbers="props.lineNumbers ? '' : undefined"
      ><code
        data-slot="code-block-code"
        :class="props.lang ? `language-${props.lang}` : undefined"
      ><span
        v-for="(line, index) in lines"
        :key="index"
        data-slot="code-block-line"
        :data-line="index + 1"
        :data-highlighted="highlighted.has(index + 1) ? '' : undefined"
        :class="cn(
          'relative block min-h-lh px-4 data-[highlighted]:bg-primary/10 data-[highlighted]:shadow-[inset_2px_0_0_0_var(--color-primary)]',
          props.lineNumbers && 'pl-14 before:absolute before:left-0 before:w-10 before:text-right before:text-muted-foreground before:select-none before:content-[attr(data-line)]',
        )"
      ><span
        v-for="(token, i) in line"
        :key="i"
        :class="fontStyleClass(token.fontStyle)"
        :style="token.color ? { color: token.color } : undefined"
      >{{ token.content }}</span></span></code></pre>
    </ScrollArea>
  </div>
</template>
