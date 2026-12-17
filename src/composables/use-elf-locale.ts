import type { App, ComputedRef, InjectionKey, MaybeRefOrGetter } from 'vue'
import { computed, hasInjectionContext, inject, provide, toValue } from 'vue'

/**
 * Every built-in text ElfUI renders: visually hidden labels, ARIA labels, placeholders and empty states. Components read
 * them through `useElfLocale()`; an explicit prop (for example `closeLabel`) always wins over the locale.
 * `{name}` placeholders are replaced by `t(key, { name: value })`.
 */
export interface ElfMessages {
  close: string
  loading: string
  more: string
  morePages: string
  previous: string
  next: string
  search: string
  noResults: string
  breadcrumb: string
  pagination: string
  notifications: string
  toggleSidebar: string
  selectPlaceholder: string
  searchPlaceholder: string
  clear: string
  remove: string
  removeItem: string
  increment: string
  decrement: string
  calendar: string
  previousMonth: string
  nextMonth: string
  pickDate: string
  pickDateRange: string
  commandPlaceholder: string
  commandEmpty: string
  addTag: string
  minimum: string
  maximum: string
  thumbValue: string
  columns: string
  selectAll: string
  selectRow: string
  noRowsDescription: string
  rowsSelected: string
  pageOf: string
  sidebar: string
  sidebarDescription: string
  notification: string
  theme: string
  switchTheme: string
  copy: string
  copied: string
  copyCode: string
  resize: string
  rating: string
  ratingValue: string
  previousSlide: string
  nextSlide: string
  slideOf: string
  carousel: string
  dropFiles: string
  browseFiles: string
  chooseFiles: string
  removeFile: string
  fileTooLarge: string
  fileTypeNotAllowed: string
  tooManyFiles: string
  chartData: string
  showData: string
  hideData: string
  datumSourceFor: string
  datumSource: string
  datumMeasured: string
  datumMethod: string
  datumStale: string
  datumNotStated: string
  meterValue: string
  meterGood: string
  meterCaution: string
  meterCritical: string
  statusOk: string
  statusWarning: string
  statusError: string
  statusInfo: string
  statusPending: string
  statusUnknown: string
  samplePlaceholder: string
  samplePlaceholderDescription: string
  sidenote: string
  footnote: string
  footnoteBack: string
  references: string
  diff: string
  diffAdded: string
  diffRemoved: string
  diffBefore: string
  diffAfter: string
  diffNoChanges: string
  value: string
  target: string
  point: string
  upTo: string
  bulletOfTarget: string
  bulletInRange: string
  bulletInUnnamedRange: string
  sparklineRising: string
  sparklineFalling: string
  sparklineFlat: string
  sparklineSingle: string
  sparklineEmpty: string
  sparklineSpan: string
  sparklineExtremes: string
  sparklineWinLoss: string
  annotatedImageNotes: string
  printPage: string
  printPageOf: string
  opensInNewTab: string
  imageCompare: string
  imageCompareBefore: string
  imageCompareAfter: string
  imageCompareValue: string
  tallyUndo: string
  holdButtonConfirm: string
  holdButtonHint: string
  bracket: string
  bracketWinners: string
  bracketLosers: string
  bracketGrandFinal: string
  bracketRoundFinal: string
  bracketRoundSemi: string
  bracketRoundQuarter: string
  bracketRound: string
  bracketMatch: string
  bracketVersus: string
  bracketScore: string
  bracketWinner: string
  bracketBye: string
  bracketTbd: string
  bracketNotPlayed: string
  eventTimeline: string
  eventTimelineValue: string
  eventTimelineEvents: string
  logbook: string
  logbookEmpty: string
  logbookEmptyDescription: string
  logbookEmptyReadonly: string
  logbookCompose: string
  logbookSubmit: string
  unitInputUnit: string
  rankListHint: string
  rankListMoved: string
  rankListMoveTop: string
  rankListMoveUp: string
  rankListMoveDown: string
  rankListMoveBottom: string
  rankListEmpty: string
}

export type ElfMessageKey = keyof ElfMessages

/** A locale: a BCP 47 code (used by `Intl` and by Reka UI date components), the writing direction and the messages. */
export interface ElfLocale {
  code: string
  dir?: 'ltr' | 'rtl'
  messages: ElfMessages
}

export const elfLocaleEn: ElfLocale = {
  code: 'en',
  dir: 'ltr',
  messages: {
    close: 'Close',
    loading: 'Loading',
    more: 'More',
    morePages: 'More pages',
    previous: 'Previous',
    next: 'Next',
    search: 'Search',
    noResults: 'No results',
    breadcrumb: 'Breadcrumb',
    pagination: 'Pagination',
    notifications: 'Notifications ({hotkey})',
    toggleSidebar: 'Toggle sidebar',
    selectPlaceholder: 'Select an option',
    searchPlaceholder: 'Search…',
    clear: 'Clear',
    remove: 'Remove',
    removeItem: 'Remove {item}',
    increment: 'Increase',
    decrement: 'Decrease',
    calendar: 'Calendar',
    previousMonth: 'Previous month',
    nextMonth: 'Next month',
    pickDate: 'Pick a date',
    pickDateRange: 'Pick a date range',
    commandPlaceholder: 'Type a command or search…',
    commandEmpty: 'No results found.',
    addTag: 'Add a tag',
    minimum: 'Minimum',
    maximum: 'Maximum',
    thumbValue: 'Value {index} of {count}',
    columns: 'Columns',
    selectAll: 'Select all rows',
    selectRow: 'Select row',
    noRowsDescription: 'There are no rows to show.',
    rowsSelected: '{selected} of {total} row(s) selected',
    pageOf: 'Page {page} of {pageCount}',
    sidebar: 'Sidebar',
    sidebarDescription: 'Application navigation.',
    notification: 'Notification',
    theme: 'Theme',
    switchTheme: '{label}: {current}. Switch to {next}.',
    copy: 'Copy',
    copied: 'Copied',
    copyCode: 'Copy code',
    resize: 'Resize',
    rating: 'Rating',
    ratingValue: '{value} of {max}',
    previousSlide: 'Previous slide',
    nextSlide: 'Next slide',
    slideOf: 'Slide {index} of {count}',
    carousel: 'Carousel',
    dropFiles: 'Drop files here or',
    browseFiles: 'browse',
    chooseFiles: 'Choose files',
    removeFile: 'Remove {name}',
    fileTooLarge: '{name} is larger than {size}',
    fileTypeNotAllowed: '{name} is not an allowed file type',
    tooManyFiles: 'You can add at most {max} files',
    chartData: 'Chart data',
    showData: 'Show data table',
    hideData: 'Hide data table',
    datumSourceFor: 'Source for {label}',
    datumSource: 'Source',
    datumMeasured: 'Measured',
    datumMethod: 'Method',
    datumStale: 'Stale',
    datumNotStated: 'Not stated',
    meterValue: '{value} of {max}',
    meterGood: 'Good',
    meterCaution: 'Caution',
    meterCritical: 'Critical',
    statusOk: 'OK',
    statusWarning: 'Warning',
    statusError: 'Error',
    statusInfo: 'Information',
    statusPending: 'Pending',
    statusUnknown: 'Unknown',
    samplePlaceholder: 'Sample',
    samplePlaceholderDescription: 'This value is sample data, not a measurement.',
    sidenote: 'Side note',
    footnote: 'Footnote',
    footnoteBack: 'Back to reference {number}',
    references: 'References',
    diff: 'Changes',
    diffAdded: 'added',
    diffRemoved: 'removed',
    diffBefore: 'Before',
    diffAfter: 'After',
    diffNoChanges: 'No changes',
    value: 'Value',
    target: 'Target',
    point: 'Point',
    upTo: 'Up to {value}',
    bulletOfTarget: '{value} of target {target}',
    bulletInRange: '{summary}, in the {range} range',
    bulletInUnnamedRange: '{summary}, in range {index} of {count}',
    sparklineRising: 'rising from {from} to {to} over {count} points',
    sparklineFalling: 'falling from {from} to {to} over {count} points',
    sparklineFlat: 'flat at {to} over {count} points',
    sparklineSingle: 'a single value, {to}',
    sparklineEmpty: 'no data',
    sparklineSpan: '{summary}, {first} to {last}',
    sparklineExtremes: '{summary}; low {min}, high {max}',
    sparklineWinLoss: '{wins} won, {losses} lost, {draws} drawn over {count} points',
    annotatedImageNotes: 'Annotations',
    printPage: 'Page {page}',
    printPageOf: 'Page {page} of {pages}',
    opensInNewTab: '(opens in a new tab)',
    imageCompare: 'Comparison divider',
    imageCompareBefore: 'Before',
    imageCompareAfter: 'After',
    imageCompareValue: '{before}% {beforeLabel}, {after}% {afterLabel}',
    tallyUndo: 'Undo',
    holdButtonConfirm: 'Press again to confirm',
    holdButtonHint: 'Press and hold to confirm, or press twice.',
    bracket: 'Tournament bracket',
    bracketWinners: 'Winners bracket',
    bracketLosers: 'Losers bracket',
    bracketGrandFinal: 'Grand final',
    bracketRoundFinal: 'Final',
    bracketRoundSemi: 'Semi-finals',
    bracketRoundQuarter: 'Quarter-finals',
    bracketRound: 'Round {number}',
    bracketMatch: 'Match {number}',
    bracketVersus: '{a} versus {b}',
    bracketScore: '{a} to {b}',
    bracketWinner: 'Winner',
    bracketBye: 'Bye',
    bracketTbd: 'To be determined',
    bracketNotPlayed: 'Not played',
    eventTimeline: 'Playback position',
    eventTimelineValue: '{time} of {duration}',
    eventTimelineEvents: 'Events',
    logbook: 'Logbook',
    logbookEmpty: 'No entries yet',
    logbookEmptyDescription: 'Write the first entry below.',
    logbookEmptyReadonly: 'Entries will appear here.',
    logbookCompose: 'New entry',
    logbookSubmit: 'Add entry',
    unitInputUnit: 'Unit',
    rankListHint: 'Press Alt and the up or down arrow to move the focused item. Alt and Home or End moves it to the top or bottom.',
    rankListMoved: '{item} moved to position {position} of {total}',
    rankListMoveTop: 'Move to top',
    rankListMoveUp: 'Move up',
    rankListMoveDown: 'Move down',
    rankListMoveBottom: 'Move to bottom',
    rankListEmpty: 'Nothing to rank yet.',
  },
}

export const elfLocaleTr: ElfLocale = {
  code: 'tr',
  dir: 'ltr',
  messages: {
    close: 'Kapat',
    loading: 'Yükleniyor',
    more: 'Daha fazla',
    morePages: 'Diğer sayfalar',
    previous: 'Önceki',
    next: 'Sonraki',
    search: 'Ara',
    noResults: 'Sonuç yok',
    breadcrumb: 'İçerik yolu',
    pagination: 'Sayfalama',
    notifications: 'Bildirimler ({hotkey})',
    toggleSidebar: 'Kenar çubuğunu aç/kapat',
    selectPlaceholder: 'Bir seçenek seçin',
    searchPlaceholder: 'Ara…',
    clear: 'Temizle',
    remove: 'Kaldır',
    removeItem: '{item} öğesini kaldır',
    increment: 'Artır',
    decrement: 'Azalt',
    calendar: 'Takvim',
    previousMonth: 'Önceki ay',
    nextMonth: 'Sonraki ay',
    pickDate: 'Tarih seçin',
    pickDateRange: 'Tarih aralığı seçin',
    commandPlaceholder: 'Bir komut yazın veya arayın…',
    commandEmpty: 'Sonuç bulunamadı.',
    addTag: 'Etiket ekle',
    minimum: 'En az',
    maximum: 'En çok',
    thumbValue: 'Değer {index} / {count}',
    columns: 'Sütunlar',
    selectAll: 'Tüm satırları seç',
    selectRow: 'Satırı seç',
    noRowsDescription: 'Gösterilecek satır yok.',
    rowsSelected: '{total} satırdan {selected} tanesi seçili',
    pageOf: 'Sayfa {page} / {pageCount}',
    sidebar: 'Kenar çubuğu',
    sidebarDescription: 'Uygulama gezinmesi.',
    notification: 'Bildirim',
    theme: 'Tema',
    switchTheme: '{label}: {current}. {next} temasına geç.',
    copy: 'Kopyala',
    copied: 'Kopyalandı',
    copyCode: 'Kodu kopyala',
    resize: 'Yeniden boyutlandır',
    rating: 'Puan',
    ratingValue: '{max} üzerinden {value}',
    previousSlide: 'Önceki slayt',
    nextSlide: 'Sonraki slayt',
    slideOf: 'Slayt {index} / {count}',
    carousel: 'Karusel',
    dropFiles: 'Dosyaları buraya bırakın veya',
    browseFiles: 'göz atın',
    chooseFiles: 'Dosya seçin',
    removeFile: '{name} dosyasını kaldır',
    fileTooLarge: '{name}, {size} sınırını aşıyor',
    fileTypeNotAllowed: '{name} izin verilen bir dosya türü değil',
    tooManyFiles: 'En fazla {max} dosya ekleyebilirsiniz',
    chartData: 'Grafik verileri',
    showData: 'Veri tablosunu göster',
    hideData: 'Veri tablosunu gizle',
    datumSourceFor: '{label} kaynağı',
    datumSource: 'Kaynak',
    datumMeasured: 'Ölçüm zamanı',
    datumMethod: 'Yöntem',
    datumStale: 'Eski',
    datumNotStated: 'Belirtilmemiş',
    meterValue: '{max} üzerinden {value}',
    meterGood: 'İyi',
    meterCaution: 'Dikkat',
    meterCritical: 'Kritik',
    statusOk: 'Tamam',
    statusWarning: 'Uyarı',
    statusError: 'Hata',
    statusInfo: 'Bilgi',
    statusPending: 'Bekliyor',
    statusUnknown: 'Bilinmiyor',
    samplePlaceholder: 'Örnek',
    samplePlaceholderDescription: 'Bu değer bir ölçüm değil, örnek veridir.',
    sidenote: 'Kenar notu',
    footnote: 'Dipnot',
    footnoteBack: '{number}. atfa dön',
    references: 'Kaynaklar',
    diff: 'Değişiklikler',
    diffAdded: 'eklendi',
    diffRemoved: 'silindi',
    diffBefore: 'Önce',
    diffAfter: 'Sonra',
    diffNoChanges: 'Değişiklik yok',
    value: 'Değer',
    target: 'Hedef',
    point: 'Nokta',
    upTo: 'En çok {value}',
    bulletOfTarget: 'Hedef {target} üzerinden {value}',
    bulletInRange: '{summary}, {range} aralığında',
    bulletInUnnamedRange: '{summary}, {count} aralıktan {index}. aralıkta',
    sparklineRising: '{count} noktada {from} değerinden {to} değerine yükseliyor',
    sparklineFalling: '{count} noktada {from} değerinden {to} değerine düşüyor',
    sparklineFlat: '{count} noktada {to} değerinde sabit',
    sparklineSingle: 'tek değer, {to}',
    sparklineEmpty: 'veri yok',
    sparklineSpan: '{summary}, {first} - {last}',
    sparklineExtremes: '{summary}; en düşük {min}, en yüksek {max}',
    sparklineWinLoss: '{count} noktada {wins} galibiyet, {losses} mağlubiyet, {draws} beraberlik',
    annotatedImageNotes: 'Açıklamalar',
    printPage: 'Sayfa {page}',
    printPageOf: 'Sayfa {page} / {pages}',
    opensInNewTab: '(yeni sekmede açılır)',
    imageCompare: 'Karşılaştırma ayırıcısı',
    imageCompareBefore: 'Önce',
    imageCompareAfter: 'Sonra',
    imageCompareValue: '%{before} {beforeLabel}, %{after} {afterLabel}',
    tallyUndo: 'Geri al',
    holdButtonConfirm: 'Onaylamak için tekrar basın',
    holdButtonHint: 'Onaylamak için basılı tutun veya iki kez basın.',
    bracket: 'Turnuva şeması',
    bracketWinners: 'Kazananlar tablosu',
    bracketLosers: 'Kaybedenler tablosu',
    bracketGrandFinal: 'Büyük final',
    bracketRoundFinal: 'Final',
    bracketRoundSemi: 'Yarı final',
    bracketRoundQuarter: 'Çeyrek final',
    bracketRound: '{number}. tur',
    bracketMatch: '{number}. maç',
    bracketVersus: '{a} - {b}',
    bracketScore: '{a} - {b}',
    bracketWinner: 'Kazanan',
    bracketBye: 'Bay',
    bracketTbd: 'Belirlenecek',
    bracketNotPlayed: 'Oynanmadı',
    eventTimeline: 'Oynatma konumu',
    eventTimelineValue: '{duration} içinde {time}',
    eventTimelineEvents: 'Olaylar',
    logbook: 'Kayıt defteri',
    logbookEmpty: 'Henüz kayıt yok',
    logbookEmptyDescription: 'İlk kaydı aşağıya yazın.',
    logbookEmptyReadonly: 'Kayıtlar burada görünecek.',
    logbookCompose: 'Yeni kayıt',
    logbookSubmit: 'Kayıt ekle',
    unitInputUnit: 'Birim',
    rankListHint: 'Odaklanan öğeyi taşımak için Alt ile yukarı veya aşağı oku kullanın. Alt ile Home veya End öğeyi başa ya da sona taşır.',
    rankListMoved: '{item}, {total} öğe içinde {position}. sıraya taşındı',
    rankListMoveTop: 'En üste taşı',
    rankListMoveUp: 'Yukarı taşı',
    rankListMoveDown: 'Aşağı taşı',
    rankListMoveBottom: 'En alta taşı',
    rankListEmpty: 'Henüz sıralanacak bir şey yok.',
  },
}

/** The built-in locales, by code. */
export const elfLocales = { en: elfLocaleEn, tr: elfLocaleTr } as const
export type ElfLocaleCode = keyof typeof elfLocales

/** Builds a locale from a code and partial messages; missing messages fall back to English. */
export function defineElfLocale(code: string, messages: Partial<ElfMessages>, dir: 'ltr' | 'rtl' = 'ltr'): ElfLocale {
  return { code, dir, messages: { ...elfLocaleEn.messages, ...messages } }
}

/** Resolves a built-in code or a locale object. Unknown codes fall back to English. */
export function resolveElfLocale(locale: ElfLocaleCode | ElfLocale | string | undefined): ElfLocale {
  if (!locale) return elfLocaleEn
  if (typeof locale === 'string') return elfLocales[locale as ElfLocaleCode] ?? elfLocaleEn
  return { ...locale, messages: { ...elfLocaleEn.messages, ...locale.messages } }
}

export const ElfLocaleKey: InjectionKey<ComputedRef<ElfLocale>> = Symbol('ElfLocale')

function format(message: string, params?: Record<string, string | number>) {
  if (!params) return message
  return message.replace(/\{(\w+)\}/g, (match, name: string) => (name in params ? String(params[name]) : match))
}

export interface UseElfLocaleReturn {
  /** The active locale. English unless an `ElfConfigProvider`, `provideElfLocale` or the Nuxt `elfui.locale` option sets one. */
  locale: ComputedRef<ElfLocale>
  /** Returns a message of the active locale with `{name}` placeholders filled in. */
  t: (key: ElfMessageKey, params?: Record<string, string | number>) => string
}

/** Reads the active locale. Safe outside a component (returns English). */
export function useElfLocale(): UseElfLocaleReturn {
  const injected = hasInjectionContext() ? inject(ElfLocaleKey, null) : null
  const locale = injected ?? computed(() => elfLocaleEn)
  return {
    locale,
    t: (key, params) => format(locale.value.messages[key] ?? elfLocaleEn.messages[key], params),
  }
}

/** Provides a locale to every ElfUI component below the current component (or the whole app when `app` is passed). */
export function provideElfLocale(locale: MaybeRefOrGetter<ElfLocaleCode | ElfLocale | string | undefined>, app?: App): ComputedRef<ElfLocale> {
  const resolved = computed(() => resolveElfLocale(toValue(locale)))
  if (app) app.provide(ElfLocaleKey, resolved)
  else provide(ElfLocaleKey, resolved)
  return resolved
}
