<script setup lang="ts">
// Worst-case content for tests/browser/stress.test.ts: long unbroken words, huge numbers, empty and one-row lists.
import { Plus } from '@lucide/vue'
import {
  createDataTableColumnHelper,
  ElfAvatar, ElfAvatarFallback, ElfAvatarImage, ElfBadge, ElfBreadcrumb, ElfBreadcrumbItem, ElfBreadcrumbLink, ElfBreadcrumbList, ElfBreadcrumbPage,
  ElfBreadcrumbSeparator, ElfButton, ElfCard, ElfCardContent, ElfCardDescription, ElfCardHeader, ElfCardTitle, ElfCombobox, ElfComboboxAnchor,
  ElfComboboxInput, ElfComboboxItem, ElfComboboxList, ElfComboboxTrigger, ElfDataTable, ElfDatum, ElfDialog, ElfDialogContent, ElfDialogDescription,
  ElfDialogFooter, ElfDialogHeader, ElfDialogTitle, ElfLink, ElfMeter, ElfPagination, ElfPaginationContent, ElfPaginationEllipsis, ElfPaginationItem,
  ElfPaginationNext, ElfPaginationPrev, ElfSelect, ElfSelectContent, ElfSelectItem, ElfSelectTrigger, ElfSelectValue, ElfSidebar, ElfSidebarContent,
  ElfSidebarGroup, ElfSidebarGroupContent, ElfSidebarGroupLabel, ElfSidebarInset, ElfSidebarMenu, ElfSidebarMenuBadge, ElfSidebarMenuButton,
  ElfSidebarMenuItem, ElfSidebarProvider, ElfStatCard, ElfTabs, ElfTabsContent, ElfTabsList, ElfTabsTrigger, ElfTagsInput, ElfTimeline,
  ElfTimelineConnector, ElfTimelineContent, ElfTimelineItem, ElfTimelineMarker, ElfTimelineTime, ElfTimelineTitle, ElfToaster, ElfTooltip,
  ElfTooltipContent, ElfTooltipTrigger, useToast, ElfBracket,
  ElfButtonGroup, ElfButtonGroupText, ElfInput, ElfItem, ElfItemActions, ElfItemContent, ElfItemDescription, ElfItemGroup, ElfItemTitle, ElfNativeSelect,
  ElfNativeSelectOption,
} from '@xouyi/elfui'
import { onMounted, ref } from 'vue'

defineProps<{ name: string }>()

const WORD = 'Antidisestablishmentarianism'.repeat(3)
const SENTENCE = 'A very long label that keeps going and going well past the width of any phone screen in the world'
const URL_TEXT = `https://example.com/${'very-long-path-segment/'.repeat(8)}?query=${'x'.repeat(60)}`
const BIG = '1,234,567,890'
const NAME40 = 'Bartholomew Maximilian Featherstonehaugh'

const { toast } = useToast()
onMounted(() => {
  toast(`${SENTENCE} ${WORD}`, { description: `${SENTENCE} ${URL_TEXT}`, duration: 600_000 })
})

const tags = ref([WORD, 'a', SENTENCE, 'tag two', URL_TEXT, 'x'.repeat(30), 'more', 'tags', 'here', 'and', 'there'])
const member = ref<string>()
const page = ref(9999)

interface Row { id: string, name: string, note: string }
const col = createDataTableColumnHelper<Row>()
const columns = [col.accessor('name', { header: 'Name' }), col.accessor('note', { header: 'Note' })]
const longRows: Row[] = [
  { id: '1', name: WORD, note: `${SENTENCE} ${URL_TEXT}` },
  { id: '2', name: 'Ada', note: 'short' },
]
const oneRow: Row[] = [{ id: '1', name: 'Only row', note: 'Only note' }]
const noRows: Row[] = []

const crumbs = Array.from({ length: 8 }, (_, i) => `${i + 1} ${WORD}`)
const tabs = Array.from({ length: 12 }, (_, i) => `${i + 1} ${SENTENCE}`)
const options = [WORD, `${SENTENCE} ${SENTENCE}`, URL_TEXT]
const events = [
  { id: 'a', title: `${SENTENCE} ${WORD}`, datetime: '2026-01-10', text: `${URL_TEXT} ${SENTENCE}` },
  { id: 'b', title: 'Short', datetime: '2026-02-01', text: 'Short text.' },
]
</script>

<template>
  <div class="w-full p-4">
    <template v-if="name === 'button'">
      <div class="flex flex-col items-start gap-3">
        <ElfButton>{{ SENTENCE }}</ElfButton>
        <ElfButton>{{ WORD }}</ElfButton>
        <ElfButton variant="outline">
          <Plus />{{ SENTENCE }}
        </ElfButton>
        <ElfButton size="icon" aria-label="Add">
          <Plus />
        </ElfButton>
      </div>
    </template>

    <template v-else-if="name === 'badge'">
      <div class="flex flex-wrap gap-2">
        <ElfBadge>{{ WORD }}</ElfBadge>
        <ElfBadge variant="outline">
          {{ SENTENCE }}
        </ElfBadge>
        <ElfBadge>1</ElfBadge>
      </div>
    </template>

    <template v-else-if="name === 'avatar'">
      <div class="flex flex-wrap items-center gap-3">
        <ElfAvatar>
          <ElfAvatarImage src="data:image/png;base64,broken" alt="Missing" />
          <ElfAvatarFallback name="Missing Image" />
        </ElfAvatar>
        <ElfAvatar><ElfAvatarFallback name="X" /></ElfAvatar>
        <ElfAvatar><ElfAvatarFallback :name="NAME40" /></ElfAvatar>
        <ElfAvatar><ElfAvatarFallback name="" /></ElfAvatar>
      </div>
    </template>

    <template v-else-if="name === 'card'">
      <ElfCard class="w-full max-w-sm">
        <ElfCardHeader>
          <ElfCardTitle>{{ WORD }}</ElfCardTitle>
          <ElfCardDescription>{{ URL_TEXT }}</ElfCardDescription>
        </ElfCardHeader>
        <ElfCardContent>
          <p class="text-sm">
            {{ WORD }}{{ WORD }} {{ URL_TEXT }}
          </p>
        </ElfCardContent>
      </ElfCard>
    </template>

    <template v-else-if="name === 'breadcrumb'">
      <ElfBreadcrumb>
        <ElfBreadcrumbList>
          <template v-for="(c, i) in crumbs" :key="c">
            <ElfBreadcrumbItem>
              <ElfBreadcrumbPage v-if="i === crumbs.length - 1">
                {{ c }}
              </ElfBreadcrumbPage>
              <ElfBreadcrumbLink v-else href="#x">
                {{ c }}
              </ElfBreadcrumbLink>
            </ElfBreadcrumbItem>
            <ElfBreadcrumbSeparator v-if="i < crumbs.length - 1" />
          </template>
        </ElfBreadcrumbList>
      </ElfBreadcrumb>
    </template>

    <template v-else-if="name === 'tabs'">
      <ElfTabs default-value="t0" class="w-full">
        <ElfTabsList aria-label="Sections">
          <ElfTabsTrigger v-for="(t, i) in tabs" :key="t" :value="`t${i}`">
            {{ t }}
          </ElfTabsTrigger>
        </ElfTabsList>
        <ElfTabsContent v-for="(t, i) in tabs" :key="t" :value="`t${i}`" class="text-sm">
          {{ WORD }}{{ WORD }}
        </ElfTabsContent>
      </ElfTabs>
    </template>

    <template v-else-if="name === 'select'">
      <ElfSelect default-open>
        <ElfSelectTrigger aria-label="Pick">
          <ElfSelectValue placeholder="Pick" />
        </ElfSelectTrigger>
        <ElfSelectContent>
          <ElfSelectItem v-for="o in options" :key="o" :value="o">
            {{ o }}
          </ElfSelectItem>
        </ElfSelectContent>
      </ElfSelect>
      <ElfSelect :default-value="options[1]">
        <ElfSelectTrigger aria-label="Chosen" class="mt-3">
          <ElfSelectValue />
        </ElfSelectTrigger>
        <ElfSelectContent>
          <ElfSelectItem v-for="o in options" :key="o" :value="o">
            {{ o }}
          </ElfSelectItem>
        </ElfSelectContent>
      </ElfSelect>
    </template>

    <template v-else-if="name === 'combobox'">
      <ElfCombobox v-model="member" default-open>
        <ElfComboboxAnchor>
          <ElfComboboxInput aria-label="Member" placeholder="Pick" />
          <ElfComboboxTrigger />
        </ElfComboboxAnchor>
        <ElfComboboxList>
          <ElfComboboxItem v-for="o in options" :key="o" :value="o">
            {{ o }}
          </ElfComboboxItem>
        </ElfComboboxList>
      </ElfCombobox>
    </template>

    <template v-else-if="name === 'toast'">
      <ElfToaster />
      <p class="text-sm">
        Page content.
      </p>
    </template>

    <template v-else-if="name === 'dialog'">
      <ElfDialog default-open>
        <ElfDialogContent>
          <ElfDialogHeader>
            <ElfDialogTitle>{{ WORD }} {{ SENTENCE }}</ElfDialogTitle>
            <ElfDialogDescription>{{ URL_TEXT }}</ElfDialogDescription>
          </ElfDialogHeader>
          <div class="flex flex-col gap-2 text-sm">
            <p v-for="n in 60" :key="n">
              {{ n }} {{ SENTENCE }} {{ WORD }}
            </p>
          </div>
          <ElfDialogFooter>
            <ElfButton>Save</ElfButton>
          </ElfDialogFooter>
        </ElfDialogContent>
      </ElfDialog>
    </template>

    <template v-else-if="name === 'stat-card'">
      <div class="grid w-full max-w-3xl gap-4 sm:grid-cols-2">
        <ElfStatCard :label="`${SENTENCE} ${WORD}`" :value="BIG" trend="+1,234,567,890%" trend-direction="up" trend-label="up" :hint="SENTENCE" />
        <ElfStatCard label="Huge" value="123456789012345678901234567890" />
        <ElfStatCard label="One" value="1" />
      </div>
    </template>

    <template v-else-if="name === 'data-table'">
      <div class="flex w-full flex-col gap-6">
        <ElfDataTable caption="Long cells" :columns="columns" :data="longRows" row-key="id" class="w-full" />
        <ElfDataTable caption="No rows" :columns="columns" :data="noRows" row-key="id" class="w-full" />
        <ElfDataTable caption="One row" :columns="columns" :data="oneRow" row-key="id" class="w-full" />
      </div>
    </template>

    <template v-else-if="name === 'pagination'">
      <ElfPagination v-model:page="page" :total="100000" :items-per-page="10">
        <ElfPaginationContent v-slot="{ items }">
          <ElfPaginationPrev />
          <template v-for="(item, i) in items" :key="i">
            <ElfPaginationItem v-if="item.type === 'page'" :value="item.value" />
            <ElfPaginationEllipsis v-else />
          </template>
          <ElfPaginationNext />
        </ElfPaginationContent>
      </ElfPagination>
    </template>

    <template v-else-if="name === 'sidebar'">
      <ElfSidebarProvider class="h-[26rem] min-h-0 overflow-hidden">
        <ElfSidebar label="Main navigation">
          <ElfSidebarContent>
            <ElfSidebarGroup>
              <ElfSidebarGroupLabel>{{ SENTENCE }}</ElfSidebarGroupLabel>
              <ElfSidebarGroupContent>
                <ElfSidebarMenu>
                  <ElfSidebarMenuItem v-for="o in options" :key="o">
                    <ElfSidebarMenuButton as-child>
                      <a href="#x" @click.prevent><Plus /><span>{{ o }}</span></a>
                    </ElfSidebarMenuButton>
                    <ElfSidebarMenuBadge>99999</ElfSidebarMenuBadge>
                  </ElfSidebarMenuItem>
                </ElfSidebarMenu>
              </ElfSidebarGroupContent>
            </ElfSidebarGroup>
          </ElfSidebarContent>
        </ElfSidebar>
        <ElfSidebarInset class="overflow-auto p-4 text-sm">
          {{ WORD }} {{ SENTENCE }}
        </ElfSidebarInset>
      </ElfSidebarProvider>
    </template>

    <template v-else-if="name === 'tags-input'">
      <ElfTagsInput v-model="tags" aria-label="Skills" class="w-full" />
    </template>

    <template v-else-if="name === 'datum'">
      <p class="flex flex-wrap items-center gap-2 text-sm">
        <span class="text-muted-foreground">{{ SENTENCE }}</span>
        <ElfDatum :value="1234567890123" unit="kWh" :label="SENTENCE" :source="`${SENTENCE} ${WORD}`" as-of="2026-03-14T14:05:00+03:00" :method="URL_TEXT" now="2026-03-14T14:20:00+03:00" time-zone="Africa/Nairobi" />
      </p>
    </template>

    <template v-else-if="name === 'meter'">
      <div class="flex w-full flex-col gap-4">
        <ElfMeter :label="`${SENTENCE} ${WORD}`" :value="1234567890" :min="0" :max="2000000000" :low="500000000" :high="1500000000" :value-text="`${BIG} of 2,000,000,000 ${WORD}`" show-value />
        <ElfMeter label="Overflowing value" :value="9999999999" :min="0" :max="100" value-text="9,999,999,999 of 100" show-value />
      </div>
    </template>

    <template v-else-if="name === 'link'">
      <p class="w-full text-sm leading-6">
        Read <ElfLink href="#url">
          {{ URL_TEXT }}
        </ElfLink> and <ElfLink href="https://example.com" external>
          {{ WORD }}
        </ElfLink>.
      </p>
    </template>

    <template v-else-if="name === 'timeline'">
      <ElfTimeline class="w-full" aria-label="Events">
        <ElfTimelineItem v-for="e in events" :key="e.id">
          <ElfTimelineMarker />
          <ElfTimelineConnector />
          <ElfTimelineContent>
            <ElfTimelineTitle>{{ e.title }}</ElfTimelineTitle>
            <ElfTimelineTime :datetime="e.datetime" />
            <p class="mt-1 text-muted-foreground">
              {{ e.text }}
            </p>
          </ElfTimelineContent>
        </ElfTimelineItem>
      </ElfTimeline>
    </template>

    <template v-else-if="name === 'bracket'">
      <ElfBracket
        class="w-full"
        :rounds="[
          { matches: [
            { participants: [{ id: 'a', name: WORD, seed: 1 }, { id: 'b', name: SENTENCE, seed: 16 }], scores: [9999999999, 0] },
            { participants: [{ id: 'c', name: WORD }, null], bye: true },
          ] },
          { matches: [{ participants: [{ id: 'a', name: WORD }, null] }] },
          { matches: [] },
        ]"
      />
    </template>

    <template v-else-if="name === 'button-group'">
      <ElfButtonGroup aria-label="Long labels" class="mb-4">
        <ElfButton variant="outline">
          {{ SENTENCE }}
        </ElfButton>
        <ElfButton variant="outline">
          {{ WORD }}
        </ElfButton>
      </ElfButtonGroup>
      <ElfButtonGroup aria-label="With input" class="w-full">
        <ElfButtonGroupText>{{ BIG }}</ElfButtonGroupText>
        <ElfInput aria-label="Value" />
        <ElfButton variant="outline">
          Go
        </ElfButton>
      </ElfButtonGroup>
    </template>

    <template v-else-if="name === 'item'">
      <ElfItemGroup aria-label="Long rows">
        <ElfItem variant="outline">
          <ElfItemContent>
            <ElfItemTitle>{{ WORD }}</ElfItemTitle>
            <ElfItemDescription>{{ URL_TEXT }}</ElfItemDescription>
          </ElfItemContent>
          <ElfItemActions>
            <ElfButton size="sm">
              {{ NAME40 }}
            </ElfButton>
          </ElfItemActions>
        </ElfItem>
      </ElfItemGroup>
    </template>

    <template v-else-if="name === 'native-select'">
      <ElfNativeSelect aria-label="Long options">
        <ElfNativeSelectOption value="a">
          {{ SENTENCE }} {{ WORD }}
        </ElfNativeSelectOption>
      </ElfNativeSelect>
    </template>

    <template v-else-if="name === 'tooltip'">
      <ElfTooltip default-open>
        <ElfTooltipTrigger as-child>
          <ElfButton variant="outline">
            Hover
          </ElfButton>
        </ElfTooltipTrigger>
        <ElfTooltipContent>{{ SENTENCE }} {{ WORD }} {{ URL_TEXT }}</ElfTooltipContent>
      </ElfTooltip>
    </template>
  </div>
</template>
