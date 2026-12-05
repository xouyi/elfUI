<script setup lang="ts">
import type { HTMLAttributes } from 'vue'
import type { FileRejection } from './file-upload'
import { File as FileIcon, Upload, X } from '@lucide/vue'
import { computed, onBeforeUnmount, ref, useTemplateRef, watch } from 'vue'
import { useElfLocale } from '../../composables/use-elf-locale'
import { glassClasses } from '../../lib/glass'
import { cn } from '../../lib/utils'
import { Button } from '../button'
import { Progress } from '../progress'
import { fileKey, formatFileSize, matchesAccept } from './file-upload'

defineOptions({
  inheritAttrs: false,
})

const props = withDefaults(defineProps<{
  /** The selected files, bound with `v-model`. */
  modelValue?: File[]
  /** `dropzone` shows a drop area with a browse button; `button` shows only a button. */
  variant?: 'dropzone' | 'button'
  /** Accepted types, like the native attribute: `image/*`, `.pdf,.docx`, `image/png`. Files that do not match are rejected. */
  accept?: string
  /** Allow more than one file. Without it a new selection replaces the current file. */
  multiple?: boolean
  /** Largest allowed file size in bytes. Larger files are rejected with a message. */
  maxSize?: number
  /** Largest allowed number of files in total. Further files are rejected with a message. */
  maxFiles?: number
  /** Hint for mobile browsers to open the camera (`user` or `environment`) instead of the file picker. */
  capture?: 'user' | 'environment'
  /** Disables the control and ignores drops. */
  disabled?: boolean
  /** Name of the native file input, for forms submitted without JavaScript. */
  name?: string
  /** Upload progress per file in percent (0 to 100): a function, or a record keyed by file name. Shows a progress bar on the row. Uploading is up to you. */
  progress?: Record<string, number> | ((file: File) => number | undefined)
  /** Show an image thumbnail for image files. */
  preview?: boolean
  /** Accessible name of the file picker. Defaults to the visible text of the control. */
  label?: string
  /** Text of the drop prompt. Defaults to the locale message `dropFiles`. */
  dropLabel?: string
  /** Text of the browse button in the dropzone. Defaults to the locale message `browseFiles`. */
  browseLabel?: string
  /** Text of the button variant. Defaults to the locale message `chooseFiles`. */
  chooseLabel?: string
  /**
   * Frosted-glass surface for the dropzone and the button: a translucent background with a backdrop blur, a soft edge and an
   * inner top highlight, drawn from the theme tokens `--elf-glass-*`. Use it over imagery or gradients. It falls back to the opaque
   * surface when `backdrop-filter` is unsupported, under `prefers-reduced-transparency: reduce` and in forced-colors mode. The
   * element renders `data-glass`.
   */
  glass?: boolean
  /** Extra classes for the root, merged with the base classes through `cn()`. */
  class?: HTMLAttributes['class']
  /** Extra classes for the dropzone surface. */
  dropzoneClass?: HTMLAttributes['class']
}>(), {
  modelValue: undefined,
  variant: 'dropzone',
  preview: true,
  glass: false,
})

const emit = defineEmits<{
  /** Emitted with the new list after files are added or removed. */
  (e: 'update:modelValue', files: File[]): void
  /** Emitted with the files that were not added (too large, wrong type or over the limit), after the message is shown. */
  (e: 'reject', rejections: FileRejection[]): void
}>()

defineSlots<{
  /** Extra content inside the dropzone under the prompt, for example "PNG or JPG up to 5 MB". */
  default?: () => unknown
  /** Replaces a file row. Receives the file, its index, the progress (0 to 100 or `undefined`), the thumbnail URL and a `remove` function. */
  item?: (props: { file: File, index: number, progress: number | undefined, previewUrl: string | undefined, remove: () => void }) => unknown
}>()

const { t, locale } = useElfLocale()
const internal = ref<File[]>([])
const files = computed(() => props.modelValue ?? internal.value)
const messages = ref<string[]>([])
const dragging = ref(false)
const input = useTemplateRef<HTMLInputElement>('input')

function setFiles(next: File[]) {
  internal.value = next
  emit('update:modelValue', next)
}

function open() {
  if (!props.disabled)
    input.value?.click()
}

function size(bytes: number) {
  return formatFileSize(bytes, locale.value.code)
}

function add(incoming: File[]) {
  if (props.disabled || !incoming.length)
    return
  const rejections: FileRejection[] = []
  const reject = (file: File, reason: FileRejection['reason'], message: string) => rejections.push({ file, reason, message })
  const current = props.multiple ? files.value : []
  const accepted: File[] = []
  const seen = new Set(current.map(fileKey))
  // Without `multiple` only the first dropped file is considered; the others are over the limit.
  const candidates = props.multiple ? incoming : incoming.slice(0, 1)
  for (const file of incoming.slice(candidates.length))
    reject(file, 'count', t('tooManyFiles', { max: 1 }))
  for (const file of candidates) {
    if (!matchesAccept(file, props.accept)) {
      reject(file, 'type', t('fileTypeNotAllowed', { name: file.name }))
    }
    else if (props.maxSize !== undefined && file.size > props.maxSize) {
      reject(file, 'size', t('fileTooLarge', { name: file.name, size: size(props.maxSize) }))
    }
    else if (!seen.has(fileKey(file)) && props.maxFiles !== undefined && current.length + accepted.length >= props.maxFiles) {
      reject(file, 'count', t('tooManyFiles', { max: props.maxFiles }))
    }
    else if (!seen.has(fileKey(file))) {
      seen.add(fileKey(file))
      accepted.push(file)
    }
  }
  messages.value = [...new Set(rejections.map(item => item.message))]
  if (accepted.length)
    setFiles([...current, ...accepted])
  if (rejections.length)
    emit('reject', rejections)
}

function onChange(event: Event) {
  const target = event.target as HTMLInputElement
  add([...(target.files ?? [])])
  // Allow picking the same file again after it was removed.
  target.value = ''
}

function onDrop(event: DragEvent) {
  dragging.value = false
  if (props.disabled)
    return
  add([...(event.dataTransfer?.files ?? [])])
}

function onDragOver() {
  if (!props.disabled)
    dragging.value = true
}

function onDragLeave(event: DragEvent) {
  if (!(event.currentTarget as HTMLElement).contains(event.relatedTarget as Node | null))
    dragging.value = false
}

function remove(file: File) {
  messages.value = []
  setFiles(files.value.filter(item => item !== file))
}

function progressOf(file: File): number | undefined {
  const progress = props.progress
  if (!progress)
    return undefined
  return typeof progress === 'function' ? progress(file) : progress[file.name]
}

// Thumbnails: one object URL per image file, revoked when the file leaves the list and on unmount.
const urls = new Map<File, string>()
const previews = ref(new Map<File, string>())
watch([files, () => props.preview], () => {
  const wanted = new Set(props.preview ? files.value.filter(file => file.type.startsWith('image/')) : [])
  for (const [file, url] of urls) {
    if (!wanted.has(file)) {
      URL.revokeObjectURL(url)
      urls.delete(file)
    }
  }
  for (const file of wanted) {
    if (!urls.has(file))
      urls.set(file, URL.createObjectURL(file))
  }
  previews.value = new Map(urls)
}, { immediate: true })
onBeforeUnmount(() => {
  for (const url of urls.values())
    URL.revokeObjectURL(url)
  urls.clear()
})

const browseName = computed(() => props.label ?? `${props.dropLabel ?? t('dropFiles')} ${props.browseLabel ?? t('browseFiles')}`)
const accepts = computed(() => props.accept)

defineExpose({ open })
</script>

<template>
  <div
    data-slot="file-upload"
    :data-variant="props.variant"
    :data-disabled="props.disabled ? '' : undefined"
    :class="cn('grid w-full gap-3', props.class)"
  >
    <input
      ref="input"
      type="file"
      hidden
      :name="props.name"
      :accept="accepts"
      :multiple="props.multiple"
      :capture="props.capture"
      :disabled="props.disabled"
      v-bind="$attrs"
      @change="onChange"
    >

    <div
      v-if="props.variant === 'dropzone'"
      data-slot="file-upload-dropzone"
      :data-dragging="dragging ? '' : undefined"
      :data-glass="props.glass ? '' : undefined"
      :class="cn(
        'flex flex-col items-center justify-center gap-2 rounded-md border border-dashed border-input bg-field-bg px-4 py-8 text-center text-sm text-foreground transition-colors motion-reduce:transition-none',
        'data-[dragging]:border-primary data-[dragging]:bg-accent data-[dragging]:text-accent-foreground',
        props.disabled && 'cursor-not-allowed opacity-50',
        props.glass && [glassClasses, 'border-dashed data-[dragging]:bg-accent/60'],
        props.dropzoneClass,
      )"
      @dragenter.prevent="onDragOver"
      @dragover.prevent="onDragOver"
      @dragleave="onDragLeave"
      @drop.prevent="onDrop"
    >
      <Upload class="size-6 text-muted-foreground" aria-hidden="true" />
      <p class="flex flex-wrap items-center justify-center gap-x-1">
        <span>{{ props.dropLabel ?? t('dropFiles') }}</span>
        <button
          type="button"
          data-slot="file-upload-trigger"
          :aria-label="browseName"
          :disabled="props.disabled"
          class="rounded-sm font-medium text-foreground underline underline-offset-4 outline-none hover:no-underline focus-visible:ring-3 focus-visible:ring-ring/50 disabled:pointer-events-none"
          @click="open"
        >
          {{ props.browseLabel ?? t('browseFiles') }}
        </button>
      </p>
      <p v-if="$slots.default" class="text-xs text-muted-foreground">
        <slot />
      </p>
    </div>

    <div v-else class="flex flex-wrap items-center gap-2">
      <Button
        type="button"
        variant="outline"
        data-slot="file-upload-trigger"
        :glass="props.glass"
        :disabled="props.disabled"
        :aria-label="props.label"
        @click="open"
      >
        <Upload aria-hidden="true" />
        {{ props.chooseLabel ?? t('chooseFiles') }}
      </Button>
      <span v-if="$slots.default" class="text-xs text-muted-foreground"><slot /></span>
    </div>

    <div data-slot="file-upload-messages" role="status" aria-live="polite" aria-atomic="true">
      <p v-for="message in messages" :key="message" class="text-sm text-destructive-text">
        {{ message }}
      </p>
    </div>

    <ul v-if="files.length" data-slot="file-upload-list" class="grid gap-2">
      <li v-for="(file, index) in files" :key="fileKey(file)" data-slot="file-upload-item" class="min-w-0">
        <slot name="item" :file="file" :index="index" :progress="progressOf(file)" :preview-url="previews.get(file)" :remove="() => remove(file)">
          <div class="flex items-center gap-3 rounded-md border bg-card p-2 text-card-foreground">
            <img
              v-if="previews.get(file)"
              :src="previews.get(file)"
              alt=""
              class="size-10 shrink-0 rounded-sm object-cover"
            >
            <span v-else class="grid size-10 shrink-0 place-items-center rounded-sm bg-muted text-muted-foreground" aria-hidden="true">
              <FileIcon class="size-5" />
            </span>
            <div class="grid min-w-0 flex-1 gap-1">
              <p class="flex min-w-0 items-baseline gap-2 text-sm">
                <span data-slot="file-upload-name" class="truncate font-medium">{{ file.name }}</span>
                <span data-slot="file-upload-size" class="shrink-0 text-xs text-muted-foreground">{{ size(file.size) }}</span>
              </p>
              <Progress v-if="progressOf(file) !== undefined" size="sm" :model-value="progressOf(file)" :label="file.name" />
            </div>
            <Button
              type="button"
              variant="ghost"
              size="icon"
              data-slot="file-upload-remove"
              :aria-label="t('removeFile', { name: file.name })"
              :disabled="props.disabled"
              class="size-8 shrink-0"
              @click="remove(file)"
            >
              <X aria-hidden="true" />
            </Button>
          </div>
        </slot>
      </li>
    </ul>
  </div>
</template>
