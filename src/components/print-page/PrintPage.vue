<script setup lang="ts">
import type { PrintPageProps } from './index'
import { useElementSize } from '@vueuse/core'
import { computed, ref } from 'vue'
import { useElfLocale } from '../../composables/use-elf-locale'
import { cn } from '../../lib/utils'
import { fitPrintPage, printPageRule, resolvePrintPage } from './index'

const props = withDefaults(defineProps<PrintPageProps>(), {
  size: 'a4',
  orientation: 'portrait',
  margin: '20mm',
  pageNumbers: false,
  page: 1,
})

defineSlots<{
  /** The page content. It flows onto further printed pages when it is longer than the sheet. */
  default?: () => unknown
  /** Running header, repeated on every printed page of the sheet. */
  header?: () => unknown
  /** Running footer, repeated on every printed page of the sheet. The page number is added after it. */
  footer?: () => unknown
}>()

const { t } = useElfLocale()

const wrapperRef = ref<HTMLElement>()
const sheetRef = ref<HTMLElement>()
const { width: containerWidth } = useElementSize(wrapperRef)
const { height: sheetHeight } = useElementSize(sheetRef, undefined, { box: 'border-box' })

const dimensions = computed(() => resolvePrintPage(props.size, props.orientation))
const scale = computed(() => fitPrintPage(dimensions.value.width, containerWidth.value))
// On screen the sheet is scaled down to fit and the wrapper takes the scaled height; in print both are reset by CSS.
const scaledHeight = computed(() => sheetHeight.value > 0 ? `${sheetHeight.value * scale.value}px` : `${dimensions.value.height}mm`)
// A `<style>` tag cannot be written literally in an SFC template.
const styleTag = 'style'
const rule = computed(() => printPageRule(props.size, props.orientation))
const pageText = computed(() => props.pages
  ? t('printPageOf', { page: props.page, pages: props.pages })
  : t('printPage', { page: props.page }))
</script>

<template>
  <div
    ref="wrapperRef"
    data-slot="print-page"
    :data-size="props.size"
    :data-orientation="props.orientation"
    :style="{ '--elf-print-scale': scale, '--elf-print-height': scaledHeight }"
    class="relative h-(--elf-print-height) w-full overflow-hidden print:h-auto print:overflow-visible print:not-last:break-after-page"
  >
    <component :is="styleTag">
      {{ rule }}
    </component>
    <article
      ref="sheetRef"
      data-slot="print-page-sheet"
      :aria-label="props.label"
      :style="{
        '--elf-sheet-width': `${dimensions.width}mm`,
        '--elf-sheet-height': `${dimensions.height}mm`,
        '--elf-sheet-margin': props.margin,
      }"
      :class="cn(
        'absolute start-1/2 top-0 table h-(--elf-sheet-height) w-(--elf-sheet-width) origin-top -translate-x-1/2 scale-(--elf-print-scale) table-fixed border bg-card text-card-foreground shadow-md',
        'rtl:translate-x-1/2',
        // Printed paper is white with dark ink whatever the theme: system colours replace the theme tokens inside the sheet.
        'print:static print:h-[calc(var(--elf-sheet-height)-1mm)] print:translate-x-0 print:scale-100 print:border-0 print:shadow-none print:[--elf-border:GrayText] print:[--elf-card-foreground:CanvasText] print:[--elf-card:Canvas] print:[--elf-foreground:CanvasText] print:[--elf-muted-foreground:GrayText] print:[--elf-muted:Canvas]',
        props.class,
      )"
    >
      <div class="table-header-group">
        <div class="table-row h-px">
          <header
            data-slot="print-page-header"
            class="table-cell px-(--elf-sheet-margin) pt-(--elf-sheet-margin) align-top"
          >
            <div v-if="$slots.header" class="pb-4">
              <slot name="header" />
            </div>
          </header>
        </div>
      </div>
      <div class="table-row-group">
        <div class="table-row">
          <div data-slot="print-page-content" class="table-cell px-(--elf-sheet-margin) align-top wrap-break-word">
            <slot />
          </div>
        </div>
      </div>
      <div class="table-footer-group">
        <div class="table-row h-px">
          <footer
            data-slot="print-page-footer"
            class="table-cell px-(--elf-sheet-margin) pb-(--elf-sheet-margin) align-bottom"
          >
            <div v-if="$slots.footer || props.pageNumbers" class="flex items-baseline justify-between gap-4 pt-4 text-xs text-muted-foreground">
              <div class="min-w-0">
                <slot name="footer" />
              </div>
              <span v-if="props.pageNumbers" data-slot="print-page-number" class="ms-auto tabular-nums">{{ pageText }}</span>
            </div>
          </footer>
        </div>
      </div>
    </article>
  </div>
</template>
