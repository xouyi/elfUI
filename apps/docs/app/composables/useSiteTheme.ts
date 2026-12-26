import type { ElfTheme } from '@xouyi/elfui'

export type SiteTheme = ElfTheme
export const siteThemes: { value: SiteTheme, label: string, swatch: string }[] = [
  { value: 'elf', label: 'Elf', swatch: '#a78bfa' },
  { value: 'nova', label: 'Nova', swatch: '#ffcc00' },
  { value: 'woodelf', label: 'Woodelf', swatch: '#15803d' },
  { value: 'darkelf', label: 'Darkelf', swatch: '#fafafa' },
  { value: 'seaelf', label: 'Seaelf', swatch: '#1d4ed8' },
  { value: 'moonelf', label: 'Moonelf', swatch: '#60a5fa' },
  { value: 'sunelf', label: 'Sunelf', swatch: '#f59e0b' },
  { value: 'snowelf', label: 'Snowelf', swatch: '#7dd3fc' },
  { value: 'vampirelf', label: 'Vampire elf', swatch: '#e22c2c' },
  { value: 'highelf', label: 'Highelf', swatch: 'linear-gradient(135deg, #2dd4bf, #a855f7, #f472b6)' },
  { value: 'forestelf', label: 'Forestelf', swatch: '#10b981' },
  { value: 'bloomelf', label: 'Bloomelf', swatch: '#be185d' },
  { value: 'scrollelf', label: 'Scrollelf', swatch: '#7c3f12' },
]

/** Site-wide theme (data-theme on <html>). The `elfui` module options in nuxt.config.ts supply the themes, the default and the persistence. */
export function useSiteTheme() {
  const { theme, setTheme } = useElfTheme<SiteTheme>()
  return { theme, setTheme }
}

/**
 * The site theme as a component should render it. Until the component has mounted it reports the server value ('elf'),
 * because the stored preference is only known in the browser and components (especially lazily hydrated ones) must
 * produce the same markup as the prerendered HTML.
 */
export function useDisplayTheme() {
  const { theme } = useSiteTheme()
  const mounted = ref(false)
  onMounted(() => (mounted.value = true))
  return computed<SiteTheme>(() => (mounted.value ? theme.value : 'elf'))
}
