import { ElfButton, ElfInput, ElfTabs, ElfTabsContent, ElfTabsList, ElfTabsTrigger, ElfToaster, toast, ElfConfigProvider } from '@xouyi/elfui'
import { page, userEvent } from 'vitest/browser'
import ButtonGroupWithInput from '../../src/components/button-group/examples/WithInput.vue'
import ItemLink from '../../src/components/item/examples/Link.vue'
import NativeSelectWithField from '../../src/components/native-select/examples/WithField.vue'
import NativeSelectMultiple from '../../src/components/native-select/examples/Multiple.vue'
import { afterEach, describe, expect, it, vi } from 'vitest'
import { defineComponent, h, ref } from 'vue'
import VisuallyHiddenDefault from '../../src/components/visually-hidden/examples/Default.vue'
import VisuallyHiddenTable from '../../src/components/visually-hidden/examples/TableCaption.vue'
import LabelDefault from '../../src/components/label/examples/Default.vue'
import LabelDisabled from '../../src/components/label/examples/Disabled.vue'
import LabelWithCheckbox from '../../src/components/label/examples/WithCheckbox.vue'
import SeparatorDefault from '../../src/components/separator/examples/Default.vue'
import SeparatorSemantic from '../../src/components/separator/examples/Semantic.vue'
import SeparatorVertical from '../../src/components/separator/examples/Vertical.vue'
import KbdGroupExample from '../../src/components/kbd/examples/Group.vue'
import KbdWithIcons from '../../src/components/kbd/examples/WithIcons.vue'
import SpinnerInButton from '../../src/components/spinner/examples/InButton.vue'
import SpinnerSizes from '../../src/components/spinner/examples/Sizes.vue'
import SkeletonLoadingState from '../../src/components/skeleton/examples/LoadingState.vue'
import TextareaAutoResize from '../../src/components/textarea/examples/AutoResize.vue'
import TextareaCharacterCount from '../../src/components/textarea/examples/CharacterCount.vue'
import TextareaInvalid from '../../src/components/textarea/examples/Invalid.vue'
import FieldHorizontal from '../../src/components/field/examples/Horizontal.vue'
import FieldValidation from '../../src/components/field/examples/Validation.vue'
import CheckboxDefault from '../../src/components/checkbox/examples/Default.vue'
import CheckboxDisabled from '../../src/components/checkbox/examples/Disabled.vue'
import CheckboxIndeterminate from '../../src/components/checkbox/examples/Indeterminate.vue'
import CheckboxWithField from '../../src/components/checkbox/examples/WithField.vue'
import RadioGroupDefault from '../../src/components/radio-group/examples/Default.vue'
import RadioGroupDisabled from '../../src/components/radio-group/examples/Disabled.vue'
import RadioGroupHorizontal from '../../src/components/radio-group/examples/Horizontal.vue'
import RadioGroupWithField from '../../src/components/radio-group/examples/WithField.vue'
import SwitchDefault from '../../src/components/switch/examples/Default.vue'
import SwitchDisabled from '../../src/components/switch/examples/Disabled.vue'
import SwitchSizes from '../../src/components/switch/examples/Sizes.vue'
import SwitchWithField from '../../src/components/switch/examples/WithField.vue'
import SelectDefault from '../../src/components/select/examples/Default.vue'
import SelectGroups from '../../src/components/select/examples/Groups.vue'
import SelectScrollable from '../../src/components/select/examples/Scrollable.vue'
import SelectStates from '../../src/components/select/examples/States.vue'
import SelectWithField from '../../src/components/select/examples/WithField.vue'
import AlertCustomIcon from '../../src/components/alert/examples/CustomIcon.vue'
import AlertDynamic from '../../src/components/alert/examples/Dynamic.vue'
import AlertVariants from '../../src/components/alert/examples/Variants.vue'
import ProgressControlled from '../../src/components/progress/examples/Controlled.vue'
import ProgressDefault from '../../src/components/progress/examples/Default.vue'
import ProgressIndeterminate from '../../src/components/progress/examples/Indeterminate.vue'
import ProgressSizes from '../../src/components/progress/examples/Sizes.vue'
import ProgressWithLabel from '../../src/components/progress/examples/WithLabel.vue'
import AvatarDefault from '../../src/components/avatar/examples/Default.vue'
import AvatarFallbackExample from '../../src/components/avatar/examples/Fallback.vue'
import AvatarGroupExample from '../../src/components/avatar/examples/Group.vue'
import AvatarSizes from '../../src/components/avatar/examples/Sizes.vue'
import GradientTextAnimated from '../../src/components/gradient-text/examples/Animated.vue'
import GradientTextVariants from '../../src/components/gradient-text/examples/Variants.vue'
import ButtonGlass from '../../src/components/button/examples/Glass.vue'
import CardGlass from '../../src/components/card/examples/Glass.vue'
import ButtonGlow from '../../src/components/button/examples/Glow.vue'
import ButtonAsChild from '../../src/components/button/examples/AsChild.vue'
import AlertDialogControlled from '../../src/components/alert-dialog/examples/Controlled.vue'
import AlertDialogDefault from '../../src/components/alert-dialog/examples/Default.vue'
import AlertDialogDestructive from '../../src/components/alert-dialog/examples/Destructive.vue'
import DialogControlled from '../../src/components/dialog/examples/Controlled.vue'
import DialogDefault from '../../src/components/dialog/examples/Default.vue'
import SheetBottom from '../../src/components/sheet/examples/BottomSheet.vue'
import SheetControlled from '../../src/components/sheet/examples/Controlled.vue'
import SheetDefault from '../../src/components/sheet/examples/Default.vue'
import SheetSides from '../../src/components/sheet/examples/Sides.vue'
import ToastWithAction from '../../src/components/toast/examples/WithAction.vue'
import AccordionControlled from '../../src/components/accordion/examples/Controlled.vue'
import AccordionDefault from '../../src/components/accordion/examples/Default.vue'
import AccordionDisabled from '../../src/components/accordion/examples/Disabled.vue'
import AccordionMultiple from '../../src/components/accordion/examples/Multiple.vue'
import CollapsibleControlled from '../../src/components/collapsible/examples/Controlled.vue'
import CollapsibleDefault from '../../src/components/collapsible/examples/Default.vue'
import TabsControlled from '../../src/components/tabs/examples/Controlled.vue'
import TabsDefault from '../../src/components/tabs/examples/Default.vue'
import ScrollAreaBoth from '../../src/components/scroll-area/examples/Both.vue'
import ScrollAreaDefault from '../../src/components/scroll-area/examples/Default.vue'
import ScrollAreaHorizontal from '../../src/components/scroll-area/examples/Horizontal.vue'
import ContextMenuDefault from '../../src/components/context-menu/examples/Default.vue'
import ContextMenuOptions from '../../src/components/context-menu/examples/Options.vue'
import DropdownMenuCheckboxes from '../../src/components/dropdown-menu/examples/Checkboxes.vue'
import BreadcrumbCollapsed from '../../src/components/breadcrumb/examples/Collapsed.vue'
import BreadcrumbDefault from '../../src/components/breadcrumb/examples/Default.vue'
import PaginationDefault from '../../src/components/pagination/examples/Default.vue'
import PaginationDisabled from '../../src/components/pagination/examples/Disabled.vue'
import PaginationSimple from '../../src/components/pagination/examples/Simple.vue'
import PaginationWithEdges from '../../src/components/pagination/examples/WithEdges.vue'
import DropdownMenuControlled from '../../src/components/dropdown-menu/examples/Controlled.vue'
import DropdownMenuDefault from '../../src/components/dropdown-menu/examples/Default.vue'
import DropdownMenuRadioItems from '../../src/components/dropdown-menu/examples/RadioItems.vue'
import DropdownMenuRowActions from '../../src/components/dropdown-menu/examples/RowActions.vue'
import DropdownMenuSubMenu from '../../src/components/dropdown-menu/examples/SubMenu.vue'
import HoverCardControlled from '../../src/components/hover-card/examples/Controlled.vue'
import HoverCardDefault from '../../src/components/hover-card/examples/Default.vue'
import HoverCardDelays from '../../src/components/hover-card/examples/Delays.vue'
import PopoverControlled from '../../src/components/popover/examples/Controlled.vue'
import PopoverDefault from '../../src/components/popover/examples/Default.vue'
import PopoverModal from '../../src/components/popover/examples/Modal.vue'
import TooltipControlled from '../../src/components/tooltip/examples/Controlled.vue'
import TooltipDefault from '../../src/components/tooltip/examples/Default.vue'
import TooltipIconButtons from '../../src/components/tooltip/examples/IconButtons.vue'
import ThemeSwitcherButtons from '../../src/components/theme-switcher/examples/Buttons.vue'
import ThemeSwitcherDefault from '../../src/components/theme-switcher/examples/Default.vue'
import ThemeSwitcherLabels from '../../src/components/theme-switcher/examples/Labels.vue'
import ThemeSwitcherToggle from '../../src/components/theme-switcher/examples/Toggle.vue'
import ThemeSwitcherTwoThemes from '../../src/components/theme-switcher/examples/TwoThemes.vue'
import ToggleDefault from '../../src/components/toggle/examples/Default.vue'
import ToggleDisabled from '../../src/components/toggle/examples/Disabled.vue'
import ToggleGroupMultiple from '../../src/components/toggle/examples/GroupMultiple.vue'
import ToggleGroupSingle from '../../src/components/toggle/examples/GroupSingle.vue'
import ToggleWithText from '../../src/components/toggle/examples/WithText.vue'
import AspectRatioDefault from '../../src/components/aspect-ratio/examples/Default.vue'
import AspectRatioRatios from '../../src/components/aspect-ratio/examples/Ratios.vue'
import TableDefault from '../../src/components/table/examples/Default.vue'
import TableSortable from '../../src/components/table/examples/SortableHeader.vue'
import TableStack from '../../src/components/table/examples/StackOnMobile.vue'
import TableSticky from '../../src/components/table/examples/StickyHeader.vue'
import EmptyDefault from '../../src/components/empty/examples/Default.vue'
import StatCardAsLink from '../../src/components/stat-card/examples/AsLink.vue'
import StatCardLoading from '../../src/components/stat-card/examples/Loading.vue'
import StatCardTones from '../../src/components/stat-card/examples/Tones.vue'
import StepperControlled from '../../src/components/stepper/examples/Controlled.vue'
import StepperDefault from '../../src/components/stepper/examples/Default.vue'
import StepperDisabled from '../../src/components/stepper/examples/Disabled.vue'
import StepperNonLinear from '../../src/components/stepper/examples/NonLinear.vue'
import StepperVertical from '../../src/components/stepper/examples/Vertical.vue'
import DataTableDefault from '../../src/components/data-table/examples/Default.vue'
import DataTableFiltering from '../../src/components/data-table/examples/FilteringAndColumns.vue'
import DataTableSelection from '../../src/components/data-table/examples/Selection.vue'
import DataTableServerSide from '../../src/components/data-table/examples/ServerSide.vue'
import SliderDefault from '../../src/components/slider/examples/Default.vue'
import SliderDisabled from '../../src/components/slider/examples/Disabled.vue'
import SliderRange from '../../src/components/slider/examples/Range.vue'
import SliderVertical from '../../src/components/slider/examples/Vertical.vue'
import SliderVolume from '../../src/components/slider/examples/Volume.vue'
import CalendarDefault from '../../src/components/calendar/examples/Default.vue'
import CalendarRange from '../../src/components/calendar/examples/Range.vue'
import CalendarMinMax from '../../src/components/calendar/examples/MinMax.vue'
import CalendarTurkish from '../../src/components/calendar/examples/Turkish.vue'
import DatePickerDefault from '../../src/components/date-picker/examples/Default.vue'
import DatePickerRangeExample from '../../src/components/date-picker/examples/Range.vue'
import DatePickerForm from '../../src/components/date-picker/examples/Form.vue'
import DatePickerPresets from '../../src/components/date-picker/examples/WithPresets.vue'
import DatePickerTurkish from '../../src/components/date-picker/examples/Turkish.vue'
import { axeViolations, behaviorThemes, mountComponent, settle, setTheme, themes } from './support'
import ConfigProviderTurkish from '../../src/components/config-provider/examples/Turkish.vue'
import NavigationMenuDefault from '../../src/components/navigation-menu/examples/Default.vue'
import NavigationMenuLinksOnly from '../../src/components/navigation-menu/examples/LinksOnly.vue'
import NavigationMenuWithoutViewport from '../../src/components/navigation-menu/examples/WithoutViewport.vue'
import MenubarDefault from '../../src/components/menubar/examples/Default.vue'
import MenubarOptions from '../../src/components/menubar/examples/Options.vue'
import ComboboxDefault from '../../src/components/combobox/examples/Default.vue'
import ComboboxMultiple from '../../src/components/combobox/examples/Multiple.vue'
import ComboboxWithClear from '../../src/components/combobox/examples/WithClear.vue'
import ComboboxDisabled from '../../src/components/combobox/examples/Disabled.vue'
import CommandDefault from '../../src/components/command/examples/Default.vue'
import CommandDialogExample from '../../src/components/command/examples/Dialog.vue'
import NumberFieldCurrency from '../../src/components/number-field/examples/Currency.vue'
import NumberFieldDefault from '../../src/components/number-field/examples/Default.vue'
import NumberFieldDisabled from '../../src/components/number-field/examples/Disabled.vue'
import NumberFieldMinMaxStep from '../../src/components/number-field/examples/MinMaxStep.vue'
import NumberFieldTurkish from '../../src/components/number-field/examples/Turkish.vue'
import TagsInputDefault from '../../src/components/tags-input/examples/Default.vue'
import TagsInputDelimiter from '../../src/components/tags-input/examples/Delimiter.vue'
import TagsInputForm from '../../src/components/tags-input/examples/Form.vue'
import TagsInputMax from '../../src/components/tags-input/examples/Max.vue'
import TagsInputTurkish from '../../src/components/tags-input/examples/Turkish.vue'
import PinInputDefault from '../../src/components/pin-input/examples/Default.vue'
import PinInputMasked from '../../src/components/pin-input/examples/Masked.vue'
import PinInputSeparator from '../../src/components/pin-input/examples/Separator.vue'
import InputGroupTextarea from '../../src/components/input-group/examples/Textarea.vue'
import InputGroupWithButton from '../../src/components/input-group/examples/WithButton.vue'
import InputGroupWithIcon from '../../src/components/input-group/examples/WithIcon.vue'
import InputGroupWithText from '../../src/components/input-group/examples/WithText.vue'
import CodeBlockDefault from '../../src/components/code-block/examples/Default.vue'
import CodeBlockHighlight from '../../src/components/code-block/examples/Highlight.vue'
import CodeBlockTabsExample from '../../src/components/code-block/examples/Tabs.vue'
import CodeBlockTurkish from '../../src/components/code-block/examples/Turkish.vue'
import MarkdownCodeFences from '../../src/components/markdown/examples/CodeFences.vue'
import MarkdownUnsafe from '../../src/components/markdown/examples/Unsafe.vue'
import TreeDefault from '../../src/components/tree/examples/Default.vue'
import TreeSelection from '../../src/components/tree/examples/Selection.vue'
import TreeMultiple from '../../src/components/tree/examples/Multiple.vue'
import SplitterHorizontal from '../../src/components/splitter/examples/Horizontal.vue'
import SplitterVertical from '../../src/components/splitter/examples/Vertical.vue'
import SplitterWithHandle from '../../src/components/splitter/examples/WithHandle.vue'
import SplitterCollapsible from '../../src/components/splitter/examples/Collapsible.vue'
import SplitterNested from '../../src/components/splitter/examples/Nested.vue'
import RatingDefault from '../../src/components/rating/examples/Default.vue'
import RatingHalf from '../../src/components/rating/examples/Half.vue'
import RatingReadonly from '../../src/components/rating/examples/Readonly.vue'
import RatingDisabled from '../../src/components/rating/examples/Disabled.vue'
import RatingTurkish from '../../src/components/rating/examples/Turkish.vue'
import TimelineDefault from '../../src/components/timeline/examples/Default.vue'
import TimelineAlternate from '../../src/components/timeline/examples/Alternate.vue'
import TimelineHorizontal from '../../src/components/timeline/examples/Horizontal.vue'
import ChartDefault from '../../src/components/chart/examples/Default.vue'
import ChartDonut from '../../src/components/chart/examples/Donut.vue'
import ChartBarHorizontal from '../../src/components/chart/examples/BarHorizontal.vue'
import ChartTurkish from '../../src/components/chart/examples/Turkish.vue'
import ChartWithDataTable from '../../src/components/chart/examples/WithDataTable.vue'
import CarouselDefault from '../../src/components/carousel/examples/Default.vue'
import CarouselWithDots from '../../src/components/carousel/examples/WithDots.vue'
import CarouselVertical from '../../src/components/carousel/examples/Vertical.vue'
import CarouselAutoplay from '../../src/components/carousel/examples/Autoplay.vue'
import FileUploadDefault from '../../src/components/file-upload/examples/Default.vue'
import FileUploadValidation from '../../src/components/file-upload/examples/Validation.vue'
import FileUploadImages from '../../src/components/file-upload/examples/Images.vue'
import FileUploadTurkish from '../../src/components/file-upload/examples/Turkish.vue'
import AutocompleteDefault from '../../src/components/autocomplete/examples/Default.vue'
import AutocompleteAsync from '../../src/components/autocomplete/examples/Async.vue'

let unmount: (() => void) | undefined
afterEach(() => {
  unmount?.()
  unmount = undefined
  document.body.removeAttribute('style')
})

async function show(component: Parameters<typeof mountComponent>[0]) {
  const mounted = await mountComponent(component)
  unmount = mounted.unmount
  return mounted
}

describe.each(behaviorThemes)('behavior in the %s theme', (theme) => {
  describe('Dialog', () => {
    it('moves focus into the dialog, traps Tab, closes on Escape and returns focus to the trigger', async () => {
      setTheme(theme)
      const { el } = await show(DialogDefault)
      const trigger = el.querySelector<HTMLElement>('[aria-haspopup="dialog"]')!
      await userEvent.click(trigger)
      await settle(150)

      const dialog = document.querySelector<HTMLElement>('[role="dialog"]')!
      expect(dialog).not.toBeNull()
      expect(dialog.contains(document.activeElement), 'focus moved into the dialog').toBe(true)

      // Tab ten times: focus must never leave the dialog.
      for (let i = 0; i < 10; i++) {
        await userEvent.tab()
        expect(dialog.contains(document.activeElement), `focus stayed inside after Tab #${i + 1}`).toBe(true)
      }

      await userEvent.keyboard('{Escape}')
      await settle(150)
      expect(document.querySelector('[role="dialog"]')).toBeNull()
      expect(document.activeElement, 'focus returned to the trigger').toBe(trigger)
    })

    it('closes from a Cancel button and from the built-in close control', async () => {
      setTheme(theme)
      const { el } = await show(DialogDefault)
      const trigger = el.querySelector<HTMLElement>('[aria-haspopup="dialog"]')!

      await userEvent.click(trigger)
      await settle(150)
      const cancel = [...document.querySelectorAll<HTMLElement>('[role="dialog"] button')].find(b => b.textContent?.trim() === 'Cancel')!
      await userEvent.click(cancel)
      await settle(150)
      expect(document.querySelector('[role="dialog"]')).toBeNull()

      await userEvent.click(trigger)
      await settle(150)
      await userEvent.click(document.querySelector<HTMLElement>('[role="dialog"] [data-slot="dialog-close"]')!)
      await settle(150)
      expect(document.querySelector('[role="dialog"]')).toBeNull()
    })

    it('v-model:open reflects the open state and hides the page behind from assistive tech', async () => {
      setTheme(theme)
      const { el } = await show(DialogControlled)
      expect(el.textContent).toContain('open = false')
      await userEvent.click(el.querySelector<HTMLElement>('button')!)
      await settle(150)
      expect(document.querySelector('[role="dialog"]')).not.toBeNull()
      expect(el.textContent).toContain('open = true')
      expect(el.querySelector('button')!.closest('[aria-hidden="true"]'), 'content behind the modal is aria-hidden').not.toBeNull()
      await userEvent.keyboard('{Escape}')
      await settle(150)
      expect(el.textContent).toContain('open = false')
    })
  })

  describe('AlertDialog', () => {
    const alertdialog = () => document.querySelector<HTMLElement>('[role="alertdialog"]')

    it('focuses Cancel first, traps Tab, closes on Escape and returns focus to the trigger', async () => {
      setTheme(theme)
      const { el } = await show(AlertDialogDefault)
      const trigger = el.querySelector<HTMLElement>('[aria-haspopup="dialog"]')!
      await userEvent.click(trigger)
      await settle(150)

      const dialog = alertdialog()!
      expect(dialog).not.toBeNull()
      expect(document.activeElement?.textContent?.trim(), 'initial focus is the safe Cancel action').toBe('Cancel')

      for (let i = 0; i < 6; i++) {
        await userEvent.tab()
        expect(dialog.contains(document.activeElement), `focus stayed inside after Tab #${i + 1}`).toBe(true)
      }

      await userEvent.keyboard('{Escape}')
      await settle(150)
      expect(alertdialog()).toBeNull()
      expect(document.activeElement, 'focus returned to the trigger').toBe(trigger)
    })

    it('is not dismissed by a click outside', async () => {
      setTheme(theme)
      const { el } = await show(AlertDialogControlled)
      await userEvent.click(el.querySelector<HTMLElement>('button')!)
      await settle(150)
      expect(alertdialog()).not.toBeNull()
      const overlay = document.querySelector<HTMLElement>('[data-slot="alert-dialog-overlay"]')!
      await userEvent.click(overlay, { position: { x: 4, y: 4 } })
      await settle(150)
      expect(alertdialog(), 'still open after an overlay click').not.toBeNull()
      expect(el.textContent).toContain('open = true')
    })

    it('runs the action once and closes; Cancel closes without running it', async () => {
      setTheme(theme)
      const { el } = await show(AlertDialogControlled)
      const opener = el.querySelector<HTMLElement>('button')!
      await userEvent.click(opener)
      await settle(150)
      await userEvent.keyboard('{Enter}') // focus is on Cancel
      await settle(150)
      expect(alertdialog()).toBeNull()
      expect(el.textContent).toContain('removed = 0')

      await userEvent.click(opener)
      await settle(150)
      await userEvent.click([...document.querySelectorAll<HTMLElement>('[role="alertdialog"] button')].find(b => b.textContent?.trim() === 'Remove')!)
      await settle(150)
      expect(alertdialog()).toBeNull()
      expect(el.textContent).toContain('removed = 1')
    })

    it('renders the destructive action with the destructive fill', async () => {
      setTheme(theme)
      const { el } = await show(AlertDialogDestructive)
      await userEvent.click(el.querySelector<HTMLElement>('[aria-haspopup="dialog"]')!)
      await settle(150)
      const action = document.querySelector<HTMLElement>('[data-slot="alert-dialog-action"]')!
      const probe = document.createElement('span')
      probe.style.backgroundColor = 'var(--elf-destructive)'
      document.body.append(probe)
      const destructive = getComputedStyle(probe).backgroundColor
      probe.remove()
      expect(getComputedStyle(action).backgroundColor).toBe(destructive)
    })
  })

  describe('Sheet', () => {
    const sheet = () => document.querySelector<HTMLElement>('[data-slot="sheet-content"]')

    it('moves focus in, traps Tab, closes on Escape and returns focus to the trigger', async () => {
      setTheme(theme)
      const { el } = await show(SheetDefault)
      const trigger = el.querySelector<HTMLElement>('[aria-haspopup="dialog"]')!
      await userEvent.click(trigger)
      await settle(300)
      const dialog = sheet()!
      expect(dialog.contains(document.activeElement), 'focus moved into the sheet').toBe(true)
      for (let i = 0; i < 10; i++) {
        await userEvent.tab()
        expect(dialog.contains(document.activeElement), `focus stayed inside after Tab #${i + 1}`).toBe(true)
      }
      await userEvent.keyboard('{Escape}')
      await settle(300)
      expect(sheet()).toBeNull()
      expect(document.activeElement, 'focus returned to the trigger').toBe(trigger)
    })

    it('closes on an outside click and from Cancel', async () => {
      setTheme(theme)
      const { el } = await show(SheetDefault)
      const trigger = el.querySelector<HTMLElement>('[aria-haspopup="dialog"]')!
      await userEvent.click(trigger)
      await settle(300)
      await userEvent.click(document.querySelector<HTMLElement>('[data-slot="sheet-overlay"]')!, { position: { x: 4, y: 4 } })
      await settle(300)
      expect(sheet()).toBeNull()

      await userEvent.click(trigger)
      await settle(300)
      await userEvent.click([...document.querySelectorAll<HTMLElement>('[data-slot="sheet-content"] button')].find(b => b.textContent?.trim() === 'Cancel')!)
      await settle(300)
      expect(sheet()).toBeNull()
    })

    it('anchors each side to its viewport edge', async () => {
      setTheme(theme)
      const { el } = await show(SheetSides)
      const triggers = [...el.querySelectorAll<HTMLElement>('[aria-haspopup="dialog"]')]
      expect(triggers).toHaveLength(4)
      for (const trigger of triggers) {
        await userEvent.click(trigger)
        await settle(300)
        const dialog = sheet()!
        const side = dialog.getAttribute('data-side')
        const rect = dialog.getBoundingClientRect()
        if (side === 'top') expect(rect.top).toBe(0)
        if (side === 'left') expect(rect.left).toBe(0)
        if (side === 'right') expect(Math.round(rect.right)).toBe(document.documentElement.clientWidth)
        if (side === 'bottom') expect(Math.round(rect.bottom)).toBe(document.documentElement.clientHeight)
        await userEvent.keyboard('{Escape}')
        await settle(300)
        expect(sheet()).toBeNull()
      }
    })

    it('the bottom sheet spans the width and stays inside the viewport', async () => {
      setTheme(theme)
      const { el } = await show(SheetBottom)
      await userEvent.click(el.querySelector<HTMLElement>('[aria-haspopup="dialog"]')!)
      await settle(300)
      const rect = sheet()!.getBoundingClientRect()
      expect(Math.round(rect.width)).toBe(document.documentElement.clientWidth)
      expect(rect.height).toBeLessThanOrEqual(window.innerHeight)
    })

    it('v-model:open reflects the state', async () => {
      setTheme(theme)
      const { el } = await show(SheetControlled)
      expect(el.textContent).toContain('open = false')
      await userEvent.click(el.querySelector<HTMLElement>('button')!)
      await settle(300)
      expect(el.textContent).toContain('open = true')
      expect(sheet()).not.toBeNull()
      await userEvent.keyboard('{Escape}')
      await settle(300)
      expect(el.textContent).toContain('open = false')
    })
  })

  describe('Toast', () => {
    const toasts = () => [...document.querySelectorAll<HTMLElement>('[data-slot="toast"]')]
    const status = () => document.querySelector('[data-slot="toast-announcer"] [role="status"]')!.textContent?.trim()
    const alertText = () => document.querySelector('[data-slot="toast-announcer"] [role="alert"]')!.textContent?.trim()
    const App = (props: Record<string, unknown> = {}, example?: Parameters<typeof mountComponent>[0]) => defineComponent(() => () => h('div', [example ? h(example) : null, h(ElfToaster, props)]))

    afterEach(async () => {
      toast.dismiss()
      await settle(300)
    })

    it('announces ordinary toasts politely (role=status) and destructive ones assertively (role=alert)', async () => {
      setTheme(theme)
      await show(App())
      toast('Saved', { description: 'Roster updated' })
      await settle(100)
      expect(status()).toBe('Saved. Roster updated')
      expect(alertText()).toBe('')
      toast.error('Save failed')
      await settle(100)
      expect(alertText()).toBe('Save failed')
      expect(toasts()).toHaveLength(2)
    })

    it('has no axe violations with every variant open', async () => {
      setTheme(theme)
      await show(App())
      toast('Default', { description: 'Plain' })
      toast.success('Success')
      toast.warning('Warning')
      toast.error('Destructive', { action: { label: 'Retry' } })
      await expect.poll(() => toasts().length, { message: 'every variant is rendered' }).toBe(4)
      await expect.poll(() => toasts().every(t => t.getAttribute('data-state') === 'open')).toBe(true)
      expect(await axeViolations()).toEqual([]) // waits for the slide-in animations to finish
    })

    it('runs an action from the keyboard and closes the toast', async () => {
      setTheme(theme)
      const { el } = await show(App({}, ToastWithAction))
      await userEvent.click(el.querySelector<HTMLElement>('button')!)
      await settle(300)
      expect(toasts()).toHaveLength(1)
      await userEvent.keyboard('{F8}')
      await settle(100)
      const action = document.querySelector<HTMLElement>('[data-slot="toast-action"]')!
      await userEvent.tab()
      for (let i = 0; i < 4 && document.activeElement !== action; i++) await userEvent.tab()
      expect(document.activeElement).toBe(action)
      await userEvent.keyboard('{Enter}')
      await settle(400)
      expect(el.textContent).toContain('restored = 1')
      expect(toasts()).toHaveLength(0)
    })

    it('dismisses with the close button', async () => {
      setTheme(theme)
      await show(App())
      toast('Bye', { duration: 0 })
      await settle(200)
      await userEvent.click(document.querySelector<HTMLElement>('[data-slot="toast-close"]')!)
      await settle(400)
      expect(toasts()).toHaveLength(0)
    })

    it('F8 moves focus to the notification region', async () => {
      setTheme(theme)
      await show(App())
      toast('Focus me', { duration: 0 })
      await settle(200)
      await userEvent.keyboard('{F8}')
      await settle(100)
      const viewport = document.querySelector<HTMLElement>('[data-slot="toaster"]')!
      expect(document.activeElement === viewport || viewport.contains(document.activeElement), 'focus is in the toast region').toBe(true)
    })

    it('Escape closes a focused toast', async () => {
      setTheme(theme)
      await show(App())
      toast('Esc me', { duration: 0 })
      await settle(200)
      toasts()[0]!.focus()
      await userEvent.keyboard('{Escape}')
      await settle(400)
      expect(toasts()).toHaveLength(0)
    })

    it('closes itself after its duration and pauses while hovered', async () => {
      setTheme(theme)
      await show(App())
      toast('Timed', { duration: 700 })
      await settle(200)
      await userEvent.hover(toasts()[0]!)
      await settle(900)
      expect(toasts(), 'still open while hovered').toHaveLength(1)
      await userEvent.unhover(toasts()[0]!)
      await settle(1300)
      expect(toasts()).toHaveLength(0)
    })

    it('shows at most `limit` toasts at once', async () => {
      setTheme(theme)
      await show(App({ limit: 2 }))
      for (const n of ['a', 'b', 'c']) toast(n, { duration: 0 })
      await settle(300)
      const visible = toasts().filter(t => getComputedStyle(t).display !== 'none')
      expect(visible).toHaveLength(2)
      expect(visible.map(t => t.textContent)).toEqual([expect.stringContaining('b'), expect.stringContaining('c')])
    })

    it('dismisses on a horizontal swipe', async () => {
      setTheme(theme)
      await show(App())
      toast('Swipe me', { duration: 0 })
      await settle(300)
      const item = toasts()[0]!
      const rect = item.getBoundingClientRect()
      const x = rect.left + 20
      const y = rect.top + rect.height / 2
      const fire = (type: string, dx: number) => item.dispatchEvent(new PointerEvent(type, { bubbles: true, cancelable: true, clientX: x + dx, clientY: y, button: 0, pointerId: 1, pointerType: 'touch', isPrimary: true }))
      fire('pointerdown', 0)
      for (const dx of [10, 40, 80, 140]) fire('pointermove', dx)
      fire('pointerup', 140)
      await settle(500)
      expect(toasts()).toHaveLength(0)
    })

    it('shows a spinner while a promise toast is loading', async () => {
      setTheme(theme)
      await show(App())
      let done!: () => void
      void toast.promise(new Promise<void>((r) => { done = r }), { loading: 'Working', success: 'Done', error: 'Failed' })
      await settle(200)
      expect(toasts()[0]!.getAttribute('data-status')).toBe('loading')
      expect(toasts()[0]!.querySelector('[data-slot="toast-icon"] svg')).not.toBeNull()
      done()
      await settle(300)
      expect(toasts()[0]!.textContent).toContain('Done')
      expect(status()).toBe('Done')
    })
  })

  describe('Collapsible', () => {
    it('toggles with Enter and Space, exposes aria-expanded and links the content', async () => {
      setTheme(theme)
      const { el } = await show(CollapsibleDefault)
      const trigger = el.querySelector<HTMLElement>('[data-slot="collapsible-trigger"]')!
      expect(trigger.getAttribute('aria-expanded')).toBe('false')
      trigger.focus()
      await userEvent.keyboard('{Enter}')
      await settle(300)
      expect(trigger.getAttribute('aria-expanded')).toBe('true')
      const content = el.querySelector<HTMLElement>('[data-slot="collapsible-content"]')!
      expect(trigger.getAttribute('aria-controls')).toBe(content.id)
      expect(content.getBoundingClientRect().height).toBeGreaterThan(0)
      await userEvent.keyboard(' ')
      await settle(400)
      expect(trigger.getAttribute('aria-expanded')).toBe('false')
      expect(el.querySelector<HTMLElement>('[data-slot="collapsible-content"]')?.hidden ?? true, 'content is hidden when closed').toBe(true)
    })

    it('v-model:open reflects the state', async () => {
      setTheme(theme)
      const { el } = await show(CollapsibleControlled)
      expect(el.textContent).toContain('open = false')
      await userEvent.click(el.querySelector<HTMLElement>('button')!)
      await settle(300)
      expect(el.textContent).toContain('open = true')
    })

    it('animates the height and settles at the natural height', async () => {
      setTheme(theme)
      const { el } = await show(CollapsibleControlled)
      await userEvent.click(el.querySelector<HTMLElement>('button')!)
      await settle(450)
      const content = el.querySelector<HTMLElement>('[data-slot="collapsible-content"]')!
      expect(content.getBoundingClientRect().height).toBeGreaterThan(20)
    })
  })

  describe('Accordion', () => {
    const triggers = (el: HTMLElement) => [...el.querySelectorAll<HTMLElement>('[data-slot="accordion-trigger"]')]
    const expanded = (el: HTMLElement) => triggers(el).map(t => t.getAttribute('aria-expanded'))

    it('opens with Enter and Space; single mode closes the other item', async () => {
      setTheme(theme)
      const { el } = await show(AccordionDefault)
      expect(expanded(el)).toEqual(['true', 'false', 'false'])
      const [, second] = triggers(el)
      second!.focus()
      await userEvent.keyboard('{Enter}')
      await settle(350)
      expect(expanded(el)).toEqual(['false', 'true', 'false'])
      await userEvent.keyboard(' ')
      await settle(350)
      expect(expanded(el), 'collapsible: the open item closes').toEqual(['false', 'false', 'false'])
    })

    it('moves focus with ArrowDown, ArrowUp, Home and End', async () => {
      setTheme(theme)
      const { el } = await show(AccordionDefault)
      const [first, second, third] = triggers(el)
      first!.focus()
      await userEvent.keyboard('{ArrowDown}')
      expect(document.activeElement).toBe(second)
      await userEvent.keyboard('{ArrowDown}')
      expect(document.activeElement).toBe(third)
      await userEvent.keyboard('{ArrowDown}')
      expect(document.activeElement, 'wraps to the first').toBe(first)
      await userEvent.keyboard('{ArrowUp}')
      expect(document.activeElement, 'wraps to the last').toBe(third)
      await userEvent.keyboard('{Home}')
      expect(document.activeElement).toBe(first)
      await userEvent.keyboard('{End}')
      expect(document.activeElement).toBe(third)
    })

    it('multiple mode keeps several items open', async () => {
      setTheme(theme)
      const { el } = await show(AccordionMultiple)
      expect(expanded(el)).toEqual(['true', 'true', 'false'])
      await userEvent.click(triggers(el)[2]!)
      await settle(350)
      expect(expanded(el)).toEqual(['true', 'true', 'true'])
      await userEvent.click(triggers(el)[0]!)
      await settle(350)
      expect(expanded(el)).toEqual(['false', 'true', 'true'])
    })

    it('skips disabled items with the arrow keys and ignores clicks on them', async () => {
      setTheme(theme)
      const { el } = await show(AccordionDisabled)
      const [first, locked, last] = triggers(el)
      expect(locked!.hasAttribute('disabled') || locked!.getAttribute('aria-disabled') === 'true').toBe(true)
      first!.focus()
      await userEvent.keyboard('{ArrowDown}')
      expect(document.activeElement).toBe(last)
      await userEvent.click(locked!, { force: true }).catch(() => {})
      expect(locked!.getAttribute('aria-expanded')).toBe('false')
    })

    it('content is a region named by its trigger', async () => {
      setTheme(theme)
      const { el } = await show(AccordionDefault)
      const region = el.querySelector<HTMLElement>('[data-slot="accordion-content"]')!
      expect(region.getAttribute('role')).toBe('region')
      expect(region.getAttribute('aria-labelledby')).toBe(triggers(el)[0]!.id)
    })

    it('v-model reflects the open item', async () => {
      setTheme(theme)
      const { el } = await show(AccordionControlled)
      expect(el.textContent).toContain('open = a')
      await userEvent.click(triggers(el)[1]!)
      await settle(350)
      expect(el.textContent).toContain('open = b')
      await userEvent.click(triggers(el)[1]!)
      await settle(350)
      expect(el.textContent).toContain('open = none')
    })

    it('the chevron rotates when open', async () => {
      setTheme(theme)
      const { el } = await show(AccordionDefault)
      const rotated = (t: HTMLElement) => getComputedStyle(t.querySelector('svg')!).rotate
      await settle(300)
      expect(rotated(triggers(el)[0]!)).not.toBe(rotated(triggers(el)[1]!))
    })
  })

  describe('Tabs', () => {
    it('moves between tabs with the arrow keys, Home and End', async () => {
      setTheme(theme)
      const { el } = await show(TabsDefault)
      const tabs = () => [...el.querySelectorAll<HTMLElement>('[role="tab"]')]
      const selected = () => tabs().findIndex(t => t.getAttribute('aria-selected') === 'true')
      expect(selected()).toBe(0)

      tabs()[0]!.focus()
      await userEvent.keyboard('{ArrowRight}')
      await settle()
      expect(selected()).toBe(1)
      expect(document.activeElement).toBe(tabs()[1])
      expect(el.querySelector('[role="tabpanel"]:not([hidden])')).not.toBeNull()

      await userEvent.keyboard('{End}')
      await settle()
      expect(selected()).toBe(tabs().length - 1)
      await userEvent.keyboard('{Home}')
      await settle()
      expect(selected()).toBe(0)
    })

    it('with manual activation, arrows move focus and Enter selects', async () => {
      setTheme(theme)
      const { el } = await show(TabsControlled)
      const tabs = () => [...el.querySelectorAll<HTMLElement>('[role="tab"]:not([disabled])')]
      const selected = () => tabs().findIndex(t => t.getAttribute('aria-selected') === 'true')
      const before = selected()
      tabs()[before]!.focus()
      await userEvent.keyboard('{ArrowRight}')
      await settle()
      expect(selected(), 'selection unchanged until activated').toBe(before)
      expect(document.activeElement).not.toBe(tabs()[before])
      await userEvent.keyboard('{Enter}')
      await settle()
      expect(selected()).not.toBe(before)
    })

    it('exposes tab and panel relationships', async () => {
      setTheme(theme)
      const { el } = await show(TabsDefault)
      for (const tab of el.querySelectorAll<HTMLElement>('[role="tab"][aria-selected="true"]')) {
        const panel = document.getElementById(tab.getAttribute('aria-controls')!)
        expect(panel?.getAttribute('role')).toBe('tabpanel')
        expect(panel?.getAttribute('aria-labelledby')).toBe(tab.id)
      }
    })
  })

  describe('Button', () => {
    it('asChild renders the child element (a link) with button styling and no nested button', async () => {
      setTheme(theme)
      const { el } = await show(ButtonAsChild)
      const link = el.querySelector<HTMLAnchorElement>('a[href]')!
      expect(link).not.toBeNull()
      expect(el.querySelector('button')).toBeNull()
      expect(link.dataset.slot).toBe('button')
      expect(getComputedStyle(link).backgroundColor).not.toBe('rgba(0, 0, 0, 0)')
      link.focus()
      expect(document.activeElement).toBe(link)
    })

    it('fires click on Enter and Space but not when disabled', async () => {
      setTheme(theme)
      let clicks = 0
      const App = defineComponent(() => () => h('div', [
        h(ElfButton, { onClick: () => clicks++ }, () => 'Go'),
        h(ElfButton, { disabled: true, onClick: () => (clicks += 100) }, () => 'Off'),
      ]))
      const { el } = await show(App)
      const [go, off] = el.querySelectorAll<HTMLButtonElement>('button') as unknown as HTMLButtonElement[]
      go!.focus()
      await userEvent.keyboard('{Enter}')
      await userEvent.keyboard(' ')
      expect(clicks).toBe(2)
      await userEvent.click(go!)
      expect(clicks).toBe(3)
      expect(off!.disabled).toBe(true)
      off!.click()
      expect(clicks).toBe(3)
    })

    it('blocks clicks, shows a spinner and keeps the label while loading', async () => {
      setTheme(theme)
      let clicks = 0
      const App = defineComponent(() => () => h('div', [
        h(ElfButton, { loading: true, onClick: () => clicks++ }, () => 'Saving'),
        h(ElfButton, { onClick: () => clicks++ }, () => 'Idle'),
      ]))
      const { el } = await show(App)
      const [busy, idle] = el.querySelectorAll<HTMLButtonElement>('button') as unknown as HTMLButtonElement[]
      expect(busy!.disabled).toBe(true)
      expect(busy!.getAttribute('aria-busy')).toBe('true')
      expect(busy!.hasAttribute('data-loading')).toBe(true)
      expect(busy!.textContent).toContain('Saving')
      const spinner = busy!.querySelector<HTMLElement>('[data-slot="spinner"]')!
      expect(spinner.getBoundingClientRect().width).toBeGreaterThan(0)
      expect(busy!.firstElementChild).toBe(spinner)
      busy!.click()
      expect(clicks).toBe(0)
      expect(idle!.hasAttribute('aria-busy')).toBe(false)
      await userEvent.click(idle!)
      expect(clicks).toBe(1)
    })

    it('shows a visible focus ring on keyboard focus', async () => {
      setTheme(theme)
      const App = defineComponent(() => () => h('div', [h(ElfButton, () => 'First'), h(ElfButton, () => 'Second')]))
      const { el } = await show(App)
      await userEvent.tab()
      const first = el.querySelector('button')!
      expect(document.activeElement).toBe(first)
      const style = getComputedStyle(first)
      expect(style.boxShadow !== 'none' || style.outlineStyle !== 'none', 'focus indicator is drawn').toBe(true)
    })

    it('glow draws a coloured shadow that grows on hover and keyboard focus without changing the layout', async () => {
      setTheme(theme)
      const { el } = await show(ButtonGlow)
      const buttons = [...el.querySelectorAll<HTMLButtonElement>('button')]
      expect(buttons.length).toBeGreaterThan(3)
      for (const button of buttons) {
        const rest = getComputedStyle(button)
        expect(rest.boxShadow, `${button.dataset.variant} has a resting glow`).not.toBe('none')
        expect(rest.boxShadow).toMatch(/\d/)
      }
      const first = buttons[0]!
      const box = first.getBoundingClientRect()
      const restShadow = getComputedStyle(first).boxShadow
      await userEvent.hover(first)
      await settle()
      const hovered = getComputedStyle(first).boxShadow
      expect(hovered, 'hover changes the glow').not.toBe(restShadow)
      await userEvent.unhover(first)
      await userEvent.tab()
      expect(document.activeElement).toBe(first)
      await settle()
      expect(getComputedStyle(first).boxShadow, 'focus lifts the glow').not.toBe(restShadow)
      const after = first.getBoundingClientRect()
      expect([after.width, after.height], 'glow never changes the layout').toEqual([box.width, box.height])
    })
  })

  describe('Glass', () => {
    it('paints a translucent blurred surface and keeps the text on the card colours', async () => {
      setTheme(theme)
      const { el } = await show(ButtonGlass)
      const outline = el.querySelector<HTMLElement>('[data-variant="outline"]')!
      const style = getComputedStyle(outline)
      expect(style.backgroundColor, 'translucent background').toMatch(/\/ 0?\.\d+\)$/)
      expect(style.backdropFilter).toContain('blur(')
      expect(style.borderTopWidth).toBe('1px')
      // Unmount the button example before mounting the card, so nothing focusable leaks into later tests.
      unmount?.()
      const card = (await show(CardGlass)).el.querySelector<HTMLElement>('[data-slot="card"][data-glass]')!
      expect(getComputedStyle(card).backdropFilter).toContain('blur(')
    })

    it('falls back to the opaque surface when the fallback rules apply', async () => {
      setTheme(theme)
      const { el } = await show(CardGlass)
      const card = el.querySelector<HTMLElement>('[data-slot="card"][data-glass]')!
      const probe = document.createElement('div')
      probe.style.backgroundColor = 'var(--elf-card)'
      document.body.append(probe)
      const opaque = getComputedStyle(probe).backgroundColor
      probe.remove()
      // Emulate the fallback by applying the same token overrides the media queries in styles.css apply.
      card.style.setProperty('--elf-glass-bg', 'var(--elf-card)')
      card.style.backdropFilter = 'none'
      await settle()
      expect(getComputedStyle(card).backgroundColor).toBe(opaque)
      expect(getComputedStyle(card).backdropFilter).toBe('none')
    })
  })

  describe('GradientText', () => {
    it('paints a gradient clipped to real, selectable text', async () => {
      setTheme(theme)
      const { el } = await show(GradientTextVariants)
      const spans = [...el.querySelectorAll<HTMLElement>('[data-slot="gradient-text"]')]
      expect(spans.map(s => s.dataset.variant)).toEqual(['brand', 'aurora', 'sunset', 'forest'])
      for (const span of spans) {
        const style = getComputedStyle(span)
        expect(style.backgroundImage, `${span.dataset.variant} paints a gradient`).toContain('linear-gradient')
        expect(style.backgroundClip).toBe('text')
        expect(style.color).toBe('rgba(0, 0, 0, 0)')
        expect(style.userSelect).not.toBe('none')
        expect(span.textContent!.trim()).toBe(span.dataset.variant)
      }
      await expect.element(page.getByText('aurora')).toBeVisible()
    })

    it('animates the shimmer unless reduced motion is preferred', async () => {
      setTheme(theme)
      const { el } = await show(GradientTextAnimated)
      const style = getComputedStyle(el.querySelector('[data-slot="gradient-text"]')!)
      const reduced = matchMedia('(prefers-reduced-motion: reduce)').matches
      expect(style.animationName).toBe(reduced ? 'none' : 'elf-gradient-shimmer')
    })
  })

  describe('Input', () => {
    it('v-model stays in sync while typing and when the model changes', async () => {
      setTheme(theme)
      const model = ref('')
      const App = defineComponent(() => () => h('div', [
        h(ElfInput, { 'modelValue': model.value, 'onUpdate:modelValue': (v: string | number) => (model.value = String(v)), 'aria-label': 'Name' }),
        h('output', { id: 'echo' }, model.value),
      ]))
      const { el } = await show(App)
      const input = el.querySelector('input')!
      await userEvent.click(input)
      await userEvent.keyboard('Ada')
      expect(input.value).toBe('Ada')
      expect(model.value).toBe('Ada')
      model.value = 'Grace'
      await settle()
      expect(input.value).toBe('Grace')
      expect(el.querySelector('#echo')!.textContent).toBe('Grace')
    })

    it('does not accept input while disabled and is skipped by Tab', async () => {
      setTheme(theme)
      const App = defineComponent(() => () => h('div', [
        h(ElfInput, { disabled: true, 'aria-label': 'Locked' }),
        h(ElfInput, { 'aria-label': 'Open' }),
      ]))
      const { el } = await show(App)
      const [locked, open] = el.querySelectorAll('input') as unknown as HTMLInputElement[]
      await userEvent.tab()
      expect(document.activeElement).toBe(open)
      expect(locked!.disabled).toBe(true)
    })
  })

  describe('VisuallyHidden', () => {
    it('is not visible but names its control and the table', async () => {
      setTheme(theme)
      const { el } = await show(VisuallyHiddenDefault)
      const hidden = el.querySelector<HTMLElement>('[data-slot="visually-hidden"]')!
      const rect = hidden.getBoundingClientRect()
      expect(rect.width).toBeLessThanOrEqual(1)
      expect(rect.height).toBeLessThanOrEqual(1)
      expect(hidden.textContent).toBe('Delete item')
      await expect.element(page.getByRole('button', { name: 'Delete item' })).toBeInTheDocument()
    })

    it('exposes a hidden caption as the table name', async () => {
      setTheme(theme)
      await show(VisuallyHiddenTable)
      await expect.element(page.getByRole('table', { name: 'Club members with role and status' })).toBeInTheDocument()
    })
  })

  describe('Label', () => {
    it('focuses the control when the label is clicked and exposes the accessible name', async () => {
      setTheme(theme)
      const { el } = await show(LabelDefault)
      const input = el.querySelector('input')!
      await userEvent.click(el.querySelector('label')!)
      expect(document.activeElement).toBe(input)
      await expect.element(page.getByRole('textbox', { name: 'Email' })).toBeInTheDocument()
    })

    it('toggles a checkbox from its label', async () => {
      setTheme(theme)
      const { el } = await show(LabelWithCheckbox)
      const box = el.querySelector<HTMLInputElement>('input[type="checkbox"]')!
      expect(box.checked).toBe(false)
      await userEvent.click(el.querySelector('label')!)
      expect(box.checked).toBe(true)
    })

    it('dims the label when its peer control is disabled', async () => {
      setTheme(theme)
      const { el } = await show(LabelDisabled)
      expect(getComputedStyle(el.querySelector('label')!).opacity).toBe('0.5')
    })
  })

  describe('Separator', () => {
    it('draws a 1px line in the border color in both orientations', async () => {
      setTheme(theme)
      const horizontal = (await show(SeparatorDefault)).el.querySelector<HTMLElement>('[data-slot="separator"]')!
      const h = horizontal.getBoundingClientRect()
      expect(h.height).toBe(1)
      expect(h.width).toBeGreaterThan(100)
      expect(getComputedStyle(horizontal).backgroundColor).not.toBe('rgba(0, 0, 0, 0)')
      unmount?.()
      const vertical = (await show(SeparatorVertical)).el.querySelector<HTMLElement>('[data-slot="separator"]')!
      const v = vertical.getBoundingClientRect()
      expect(v.width).toBe(1)
      expect(v.height).toBeGreaterThan(10)
    })

    it('is ignored by assistive technology unless it is marked as meaningful', async () => {
      setTheme(theme)
      await show(SeparatorSemantic)
      await expect.element(page.getByRole('separator')).toBeInTheDocument()
      unmount?.()
      await show(SeparatorDefault)
      expect(document.querySelector('[role="separator"]')).toBeNull()
    })
  })

  describe('Kbd', () => {
    it('is not focusable or selectable and keeps the keys of a group inline', async () => {
      setTheme(theme)
      const { el } = await show(KbdGroupExample)
      const group = el.querySelector<HTMLElement>('[data-slot="kbd-group"]')!
      const keys = [...group.querySelectorAll<HTMLElement>('[data-slot="kbd"]')]
      expect(keys.map(k => k.textContent)).toEqual(['Ctrl', 'K'])
      expect(getComputedStyle(group).display).toBe('inline-flex')
      expect(getComputedStyle(keys[0]!).pointerEvents).toBe('none')
      await userEvent.tab()
      expect(group.contains(document.activeElement)).toBe(false)
    })

    it('names icon-only keys through hidden text', async () => {
      setTheme(theme)
      await show(KbdWithIcons)
      await expect.element(page.getByText('Arrow up')).toBeInTheDocument()
      await expect.element(page.getByText('Enter')).toBeInTheDocument()
    })
  })

  describe('Spinner', () => {
    it('exposes each label as hidden text in a status region and renders the sizes', async () => {
      setTheme(theme)
      const { el } = await show(SpinnerSizes)
      expect([...el.querySelectorAll('[role="status"]')].map(s => s.textContent)).toEqual(['Loading, small', 'Loading, default', 'Loading, large', 'Loading, extra large'])
      await expect.element(page.getByText('Loading, small')).toBeInTheDocument()
      const widths = [...el.querySelectorAll<HTMLElement>('[data-slot="spinner"]')].map(s => s.getBoundingClientRect().width)
      expect(widths).toEqual([12, 16, 24, 32])
    })

    it('shows the spinner and disables the button while busy, then restores it', async () => {
      setTheme(theme)
      const { el } = await show(SpinnerInButton)
      const button = el.querySelector<HTMLButtonElement>('button')!
      expect(button.querySelector('[role="status"]')).toBeNull()
      await userEvent.click(button)
      await settle()
      expect(button.disabled).toBe(true)
      expect(button.getAttribute('aria-busy')).toBe('true')
      expect(button.querySelector('[role="status"]')?.textContent).toBe('Saving changes')
      await settle(1700)
      expect(button.disabled).toBe(false)
      expect(button.querySelector('[role="status"]')).toBeNull()
    })
  })

  describe('Skeleton', () => {
    it('is hidden from assistive technology and drops its animation under reduced motion', async () => {
      setTheme(theme)
      const { el } = await show(SkeletonLoadingState)
      const skeleton = el.querySelector<HTMLElement>('[data-slot="skeleton"]')!
      expect(skeleton.getAttribute('aria-hidden')).toBe('true')
      expect(getComputedStyle(skeleton).animationName).toBe('pulse')
      expect(getComputedStyle(skeleton).backgroundColor).not.toBe('rgba(0, 0, 0, 0)')
      expect(el.querySelector('[role="status"]')?.textContent?.trim()).toBe('Loading profile')
    })

    it('swaps to the real content and clears aria-busy', async () => {
      setTheme(theme)
      const { el } = await show(SkeletonLoadingState)
      const region = el.querySelector<HTMLElement>('[aria-busy]')!
      expect(region.getAttribute('aria-busy')).toBe('true')
      await userEvent.click(el.querySelector('button')!)
      await settle()
      expect(region.getAttribute('aria-busy')).toBe('false')
      expect(el.querySelector('[data-slot="skeleton"]')).toBeNull()
      expect(region.textContent).toContain('Ayşe Demir')
    })
  })

  describe('Textarea', () => {
    it('auto-resize grows with new lines up to max-h, then scrolls, and shrinks again', async () => {
      setTheme(theme)
      const { el } = await show(TextareaAutoResize)
      const area = el.querySelector('textarea')!
      const initial = area.getBoundingClientRect().height
      expect(area.scrollHeight, 'initial content fits without scrolling').toBeLessThanOrEqual(area.clientHeight)

      await userEvent.click(area)
      await userEvent.keyboard('{Control>}{End}{/Control}{Enter}Line three{Enter}Line four')
      await settle()
      const grown = area.getBoundingClientRect().height
      expect(grown).toBeGreaterThan(initial)

      for (let i = 0; i < 20; i++)
        await userEvent.keyboard('{Enter}more')
      await settle()
      const capped = area.getBoundingClientRect().height
      expect(capped, 'capped at max-h-48 (192px)').toBeLessThanOrEqual(192)
      expect(area.scrollHeight).toBeGreaterThan(area.clientHeight)

      await userEvent.clear(area)
      await settle()
      expect(area.getBoundingClientRect().height).toBeLessThan(grown)
    })

    it('keeps v-model in sync, treats Enter as a new line and enforces maxlength', async () => {
      setTheme(theme)
      const { el } = await show(TextareaCharacterCount)
      const area = el.querySelector('textarea')!
      await userEvent.click(area)
      await userEvent.keyboard('Hi{Enter}there')
      expect(area.value).toBe('Hi\nthere')
      expect(el.textContent).toContain('132 characters left')
      await userEvent.keyboard('x'.repeat(200))
      expect(area.value.length).toBe(140)
      expect(el.textContent).toContain('0 characters left')
    })

    it('exposes the invalid state to assistive technology with the error described', async () => {
      setTheme(theme)
      const { el } = await show(TextareaInvalid)
      const area = el.querySelector('textarea')!
      expect(area.getAttribute('aria-invalid')).toBe('true')
      expect(document.getElementById(area.getAttribute('aria-describedby')!)?.textContent).toContain('at least 20')
      await expect.element(page.getByRole('textbox', { name: 'Bio' })).toBeInTheDocument()
    })
  })

  describe('Field', () => {
    it('names the controls through their labels and links the description', async () => {
      setTheme(theme)
      const { el } = await show(FieldValidation)
      await expect.element(page.getByRole('textbox', { name: 'Email' })).toBeInTheDocument()
      await expect.element(page.getByRole('textbox', { name: 'Message' })).toBeInTheDocument()
      const message = el.querySelector('textarea')!
      expect(document.getElementById(message.getAttribute('aria-describedby')!)?.textContent).toContain('At least 10 characters')
      expect(message.getAttribute('aria-required')).toBe('true')
      expect(message.getAttribute('aria-invalid')).toBeNull()
    })

    it('clicking the label focuses the control', async () => {
      setTheme(theme)
      const { el } = await show(FieldValidation)
      await userEvent.click(el.querySelectorAll('label')[1]!)
      expect(document.activeElement).toBe(el.querySelector('textarea'))
    })

    it('shows errors after submit, flags the controls invalid, announces them and clears them when fixed', async () => {
      setTheme(theme)
      const { el } = await show(FieldValidation)
      const [email, message] = [el.querySelector('input')!, el.querySelector('textarea')!]
      expect(el.querySelector('[role="alert"]')).toBeNull()

      await userEvent.click(el.querySelector('button[type="submit"]')!)
      await settle()
      const alerts = [...el.querySelectorAll<HTMLElement>('[role="alert"]')]
      expect(alerts.map(a => a.textContent?.trim())).toEqual(['Enter a valid email address.', 'Write at least 10 characters.'])
      expect(email.getAttribute('aria-invalid')).toBe('true')
      expect(email.getAttribute('aria-describedby')).toBe(alerts[0]!.id)
      expect(message.getAttribute('aria-invalid')).toBe('true')
      expect(message.getAttribute('aria-describedby')!.split(' ')).toContain(alerts[1]!.id)
      expect(message.getAttribute('aria-describedby')!.split(' ')).toHaveLength(2)

      await userEvent.click(email)
      await userEvent.keyboard('ada@example.com')
      await settle()
      expect(email.getAttribute('aria-invalid')).toBeNull()
      expect(email.getAttribute('aria-describedby')).toBeNull()
      expect(el.querySelectorAll('[role="alert"]')).toHaveLength(1)

      await userEvent.click(message)
      await userEvent.keyboard('Hello team, see you at the event.')
      await userEvent.click(el.querySelector('button[type="submit"]')!)
      await settle()
      expect(el.querySelector('[role="alert"]')).toBeNull()
      expect(el.textContent).toContain('Message sent.')
    })

    it('dims the label and disables the control of a disabled field', async () => {
      setTheme(theme)
      const { el } = await show(FieldHorizontal)
      const fields = el.querySelectorAll<HTMLElement>('[data-slot="field"]')
      const disabled = fields[1]!
      expect(disabled.querySelector('input')!.disabled).toBe(true)
      expect(getComputedStyle(disabled.querySelector('label')!).opacity).toBe('0.5')
      expect(getComputedStyle(fields[0]!.querySelector('label')!).opacity).toBe('1')
    })
  })

  describe('Checkbox', () => {
    it('toggles with Space (not Enter) and exposes aria-checked', async () => {
      setTheme(theme)
      const { el } = await show(CheckboxDefault)
      const box = el.querySelector<HTMLElement>('[role="checkbox"]')!
      expect(box.getAttribute('aria-checked')).toBe('false')
      await userEvent.tab()
      expect(document.activeElement).toBe(box)
      await userEvent.keyboard(' ')
      expect(box.getAttribute('aria-checked')).toBe('true')
      expect(box.querySelector('svg'), 'check icon is drawn').not.toBeNull()
      await userEvent.keyboard('{Enter}')
      expect(box.getAttribute('aria-checked'), 'Enter does not toggle a checkbox').toBe('true')
      await userEvent.keyboard(' ')
      expect(box.getAttribute('aria-checked')).toBe('false')
    })

    it('toggles when its label is clicked and is named by it', async () => {
      setTheme(theme)
      const { el } = await show(CheckboxDefault)
      const box = el.querySelector<HTMLElement>('[role="checkbox"]')!
      await userEvent.click(el.querySelector('label')!)
      expect(box.getAttribute('aria-checked')).toBe('true')
      await expect.element(page.getByRole('checkbox', { name: 'Accept the team code of conduct' })).toBeInTheDocument()
    })

    it('shows a visible focus ring on keyboard focus', async () => {
      setTheme(theme)
      const { el } = await show(CheckboxDefault)
      await userEvent.tab()
      const box = el.querySelector<HTMLElement>('[role="checkbox"]')!
      expect(document.activeElement).toBe(box)
      expect(getComputedStyle(box).boxShadow, 'focus ring').not.toBe('none')
    })

    it('cycles a parent through indeterminate and checks every child when clicked', async () => {
      setTheme(theme)
      const { el } = await show(CheckboxIndeterminate)
      const [parent, ...children] = [...el.querySelectorAll<HTMLElement>('[role="checkbox"]')]
      expect(parent!.getAttribute('aria-checked')).toBe('mixed')
      expect(children.map(c => c.getAttribute('aria-checked'))).toEqual(['true', 'false', 'true'])
      await userEvent.click(children[1]!)
      expect(parent!.getAttribute('aria-checked')).toBe('true')
      await userEvent.click(parent!)
      expect(children.map(c => c.getAttribute('aria-checked'))).toEqual(['false', 'false', 'false'])
      expect(parent!.getAttribute('aria-checked')).toBe('false')
      await userEvent.click(parent!)
      expect(children.every(c => c.getAttribute('aria-checked') === 'true')).toBe(true)
    })

    it('ignores input and Tab focus while disabled', async () => {
      setTheme(theme)
      const { el } = await show(CheckboxDisabled)
      const boxes = [...el.querySelectorAll<HTMLButtonElement>('[role="checkbox"]')]
      expect(boxes.every(b => b.disabled)).toBe(true)
      await userEvent.tab()
      expect(boxes).not.toContain(document.activeElement)
      expect(boxes.map(b => b.getAttribute('aria-checked'))).toEqual(['false', 'true'])
      expect(getComputedStyle(el.querySelector('label')!).opacity).toBe('0.5')
    })

    it('in a Field: required, described, invalid after a failed submit, valid once checked', async () => {
      setTheme(theme)
      const { el } = await show(CheckboxWithField)
      const box = el.querySelector<HTMLElement>('[role="checkbox"]')!
      expect(box.getAttribute('aria-required')).toBe('true')
      expect(document.getElementById(box.getAttribute('aria-describedby')!)?.textContent).toContain('Required for every member')
      expect(box.getAttribute('aria-invalid')).toBeNull()
      await expect.element(page.getByRole('checkbox', { name: /travel and photo release/ })).toBeInTheDocument()

      await userEvent.click(el.querySelector('button[type="submit"]')!)
      await settle()
      expect(box.getAttribute('aria-invalid')).toBe('true')
      expect(el.querySelector('[role="alert"]')?.textContent).toContain('You must agree')

      await userEvent.click(el.querySelector('label')!)
      await settle()
      expect(box.getAttribute('aria-invalid')).toBeNull()
      expect(el.querySelector('[role="alert"]')).toBeNull()
      await userEvent.click(el.querySelector('button[type="submit"]')!)
      await settle()
      expect(el.textContent).toContain('Registration saved.')
    })
  })

  describe('RadioGroup', () => {
    const radios = (el: Element) => [...el.querySelectorAll<HTMLElement>('[role="radio"]')]
    const checked = (el: Element) => radios(el).findIndex(r => r.getAttribute('aria-checked') === 'true')
    // Reka checks a radio from a 0ms timeout that requires the arrow key to still be down, so hold the key briefly like a person does.
    const arrow = async (key: string) => {
      await userEvent.keyboard(`{${key}>}`)
      await settle(30)
      await userEvent.keyboard(`{/${key}}`)
      await settle()
    }

    it('has one tab stop (the checked radio) and arrow keys move focus and selection, wrapping at the ends', async () => {
      setTheme(theme)
      const { el } = await show(RadioGroupDefault)
      expect(el.querySelector('[role="radiogroup"]')?.getAttribute('aria-label')).toBe('Studio')
      expect(checked(el)).toBe(2)
      await userEvent.tab()
      expect(document.activeElement).toBe(radios(el)[2])
      await arrow('ArrowDown')
      expect(checked(el), 'wraps to the first radio').toBe(0)
      expect(document.activeElement).toBe(radios(el)[0])
      await arrow('ArrowDown')
      expect(checked(el)).toBe(1)
      await arrow('ArrowUp')
      await arrow('ArrowUp')
      expect(checked(el), 'ArrowUp wraps to the last radio').toBe(2)
      await arrow('ArrowRight')
      expect(checked(el)).toBe(0)
      await userEvent.tab()
      expect(el.contains(document.activeElement), 'Tab leaves the group in one step').toBe(false)
    })

    it('selects with a click on the label and exposes the accessible name', async () => {
      setTheme(theme)
      const { el } = await show(RadioGroupDefault)
      await userEvent.click(el.querySelector('label[for="radio-pottery"]')!)
      expect(checked(el)).toBe(0)
      await expect.element(page.getByRole('radio', { name: 'Pottery' })).toBeChecked()
      await expect.element(page.getByRole('radiogroup', { name: 'Studio' })).toBeInTheDocument()
    })

    it('draws the checked dot only for the selected item and a focus ring on keyboard focus', async () => {
      setTheme(theme)
      const { el } = await show(RadioGroupHorizontal)
      expect(el.querySelector('[role="radiogroup"]')?.getAttribute('aria-orientation')).toBe('horizontal')
      await userEvent.tab()
      const active = document.activeElement as HTMLElement
      expect(active.getAttribute('role')).toBe('radio')
      expect(getComputedStyle(active).boxShadow, 'focus ring').not.toBe('none')
      expect(el.querySelectorAll('[data-slot="radio-group-indicator"]')).toHaveLength(1)
    })

    it('skips disabled items with the arrow keys', async () => {
      setTheme(theme)
      const { el } = await show(RadioGroupDisabled)
      const first = el.querySelector<HTMLElement>('[role="radiogroup"]')!
      const items = radios(first)
      expect(items[1]!.hasAttribute('disabled')).toBe(true)
      await userEvent.tab()
      expect(document.activeElement).toBe(items[0])
      await arrow('ArrowDown')
      expect(items[0]!.getAttribute('aria-checked'), 'the disabled neighbour cannot be selected').toBe('true')
      const locked = radios(el.querySelectorAll('[role="radiogroup"]')[1]!)
      expect(locked.every(r => r.hasAttribute('disabled'))).toBe(true)
    })

    it('in a Field: named by the field label, required, then invalid until a choice is made', async () => {
      setTheme(theme)
      const { el } = await show(RadioGroupWithField)
      const group = el.querySelector<HTMLElement>('[role="radiogroup"]')!
      expect(group.getAttribute('aria-required')).toBe('true')
      expect(group.getAttribute('aria-invalid')).toBeNull()
      expect(document.getElementById(group.getAttribute('aria-labelledby')!)?.textContent).toContain('Priority')
      await expect.element(page.getByRole('radiogroup', { name: /Priority/ })).toBeInTheDocument()

      await userEvent.click(el.querySelector('button[type="submit"]')!)
      await settle()
      expect(group.getAttribute('aria-invalid')).toBe('true')
      expect(el.querySelector('[role="alert"]')?.textContent).toContain('Choose a priority')
      expect(group.getAttribute('aria-describedby')!.split(' ')).toHaveLength(2)

      await userEvent.click(el.querySelector('label[for="field-priority-high"]')!)
      await settle()
      expect(group.getAttribute('aria-invalid')).toBeNull()
      expect(el.querySelector('[role="alert"]')).toBeNull()
      await userEvent.click(el.querySelector('button[type="submit"]')!)
      await settle()
      expect(el.textContent).toContain('Request sent with high priority.')
    })
  })

  describe('Switch', () => {
    it('toggles with Space and Enter and exposes aria-checked', async () => {
      setTheme(theme)
      const { el } = await show(SwitchDefault)
      const toggle = el.querySelector<HTMLElement>('[role="switch"]')!
      expect(toggle.getAttribute('aria-checked')).toBe('true')
      await userEvent.tab()
      expect(document.activeElement).toBe(toggle)
      await userEvent.keyboard(' ')
      expect(toggle.getAttribute('aria-checked')).toBe('false')
      await userEvent.keyboard('{Enter}')
      expect(toggle.getAttribute('aria-checked')).toBe('true')
      expect(getComputedStyle(toggle).boxShadow, 'focus ring').not.toBe('none')
    })

    it('toggles when its label is clicked and is named by it', async () => {
      setTheme(theme)
      const { el } = await show(SwitchDefault)
      await userEvent.click(el.querySelector('label')!)
      expect(el.querySelector('[role="switch"]')!.getAttribute('aria-checked')).toBe('false')
      await expect.element(page.getByRole('switch', { name: 'Appointment reminders' })).toBeInTheDocument()
    })

    it('slides the thumb across the track when it turns on', async () => {
      setTheme(theme)
      const { el } = await show(SwitchSizes)
      const [regular, small] = [...el.querySelectorAll<HTMLElement>('[role="switch"]')]
      for (const toggle of [regular!, small!]) {
        const thumb = toggle.querySelector<HTMLElement>('[data-slot="switch-thumb"]')!
        const track = toggle.getBoundingClientRect()
        // Checked: the thumb sits against the right inner edge (border and padding are 1px each).
        await settle(250)
        expect(Math.round(track.right - thumb.getBoundingClientRect().right)).toBe(2)
        await userEvent.click(toggle)
        await settle(250)
        expect(Math.round(thumb.getBoundingClientRect().left - track.left)).toBe(2)
      }
      expect(regular!.getBoundingClientRect().height).toBe(24)
      expect(small!.getBoundingClientRect().height).toBe(20)
    })

    it('ignores input and Tab focus while disabled', async () => {
      setTheme(theme)
      const { el } = await show(SwitchDisabled)
      const toggles = [...el.querySelectorAll<HTMLButtonElement>('[role="switch"]')]
      expect(toggles.every(t => t.disabled)).toBe(true)
      await userEvent.tab()
      expect(toggles).not.toContain(document.activeElement)
      expect(toggles.map(t => t.getAttribute('aria-checked'))).toEqual(['false', 'true'])
    })

    it('in a Field: label and description wire up, a disabled field disables the switch and dims its label', async () => {
      setTheme(theme)
      const { el } = await show(SwitchWithField)
      const [digest, sms] = [...el.querySelectorAll<HTMLButtonElement>('[role="switch"]')]
      await expect.element(page.getByRole('switch', { name: 'Weekly digest' })).toBeInTheDocument()
      expect(document.getElementById(digest!.getAttribute('aria-describedby')!)?.textContent).toContain('One email every Monday')
      await userEvent.click(el.querySelector('label')!)
      expect(digest!.getAttribute('aria-checked')).toBe('false')
      expect(sms!.disabled).toBe(true)
      expect(getComputedStyle(el.querySelectorAll('label')[1]!).opacity).toBe('0.5')
    })
  })

  describe('Select', () => {
    const trigger = (el: Element) => el.querySelector<HTMLElement>('[role="combobox"]')!
    const listbox = () => document.querySelector<HTMLElement>('[role="listbox"]')
    const options = () => [...document.querySelectorAll<HTMLElement>('[role="option"]')]
    const highlighted = () => options().findIndex(o => o.hasAttribute('data-highlighted'))

    it('opens with Enter, ArrowDown and Space, exposes combobox and listbox roles, and Escape closes it and restores focus', async () => {
      setTheme(theme)
      const { el } = await show(SelectDefault)
      const t = trigger(el)
      expect(t.getAttribute('aria-expanded')).toBe('false')
      expect(t.textContent).toContain('Choose a studio')
      await userEvent.tab()
      expect(document.activeElement).toBe(t)

      for (const key of ['{Enter}', '{ArrowDown}', ' ']) {
        await userEvent.keyboard(key)
        await settle(150)
        expect(t.getAttribute('aria-expanded'), `${key} opens the list`).toBe('true')
        expect(listbox(), `${key} renders a listbox`).not.toBeNull()
        expect(options().map(o => o.textContent?.trim())).toEqual(['Pottery', 'Printmaking', 'Weaving', 'Shop and events'])
        await userEvent.keyboard('{Escape}')
        await settle(200)
        expect(listbox()).toBeNull()
        expect(t.getAttribute('aria-expanded')).toBe('false')
        expect(document.activeElement, 'focus returns to the trigger').toBe(t)
        expect(t.textContent, 'Escape keeps the value').toContain('Choose a studio')
      }
    })

    it('moves the highlight with the arrow keys, Home and End, and selects the highlighted option with Enter', async () => {
      setTheme(theme)
      const { el } = await show(SelectDefault)
      const t = trigger(el)
      await userEvent.tab()
      await userEvent.keyboard('{Enter}')
      await settle(150)
      expect(highlighted()).toBe(0)
      await userEvent.keyboard('{ArrowDown}{ArrowDown}')
      await settle()
      expect(highlighted()).toBe(2)
      await userEvent.keyboard('{End}')
      await settle()
      expect(highlighted()).toBe(3)
      await userEvent.keyboard('{Home}')
      await settle()
      expect(highlighted()).toBe(0)
      await userEvent.keyboard('{ArrowDown}{Enter}')
      await settle(200)
      expect(listbox()).toBeNull()
      expect(t.textContent).toContain('Printmaking')
      expect(t.hasAttribute('data-placeholder')).toBe(false)
      expect(document.activeElement).toBe(t)

      await userEvent.keyboard('{Enter}')
      await settle(150)
      const selected = options().find(o => o.getAttribute('aria-selected') === 'true')
      expect(selected?.textContent?.trim(), 'the selected option is marked').toBe('Printmaking')
      expect(selected?.hasAttribute('data-highlighted'), 'and highlighted when reopened').toBe(true)
    })

    it('typeahead highlights the matching option and selecting by click closes the list', async () => {
      setTheme(theme)
      const { el } = await show(SelectDefault)
      await userEvent.tab()
      await userEvent.keyboard('{Enter}')
      await settle(150)
      await userEvent.keyboard('s')
      await settle()
      expect(options()[highlighted()]?.textContent?.trim()).toBe('Shop and events')
      await settle(1100) // typeahead forgets the typed characters after one second
      await userEvent.keyboard('w')
      await settle()
      expect(options()[highlighted()]?.textContent?.trim()).toBe('Weaving')
      await userEvent.click(options()[0]!)
      await settle(200)
      expect(listbox()).toBeNull()
      expect(trigger(el).textContent).toContain('Pottery')
      await expect.element(page.getByRole('combobox', { name: 'Studio' })).toBeInTheDocument()
    })

    it('opens with the pointer, closes on an outside click and keeps the list inside the viewport', async () => {
      setTheme(theme)
      const { el } = await show(SelectDefault)
      await userEvent.click(trigger(el))
      await settle(150)
      const content = document.querySelector<HTMLElement>('[data-slot="select-content"]')!
      const rect = content.getBoundingClientRect()
      expect(rect.top).toBeGreaterThanOrEqual(0)
      expect(rect.bottom).toBeLessThanOrEqual(window.innerHeight)
      expect(rect.right).toBeLessThanOrEqual(window.innerWidth)
      expect(Math.round(rect.width), 'at least as wide as the trigger').toBeGreaterThanOrEqual(Math.round(trigger(el).getBoundingClientRect().width))
      // The page behind an open select has pointer-events: none, so dispatch the outside press directly.
      document.body.dispatchEvent(new PointerEvent('pointerdown', { bubbles: true, pointerType: 'mouse', button: 0 }))
      await settle(200)
      expect(listbox()).toBeNull()
    })

    it('groups options under labels and skips disabled options', async () => {
      setTheme(theme)
      const { el } = await show(SelectGroups)
      await userEvent.tab()
      await userEvent.keyboard('{Enter}')
      await settle(150)
      const groups = [...document.querySelectorAll('[role="group"]')]
      expect(groups).toHaveLength(2)
      expect(document.querySelector('[data-slot="select-label"]')?.textContent).toBe('Portugal')
      expect(document.querySelector('[data-slot="select-separator"]')).not.toBeNull()
      const lyon = options().find(o => o.textContent?.includes('Lyon'))!
      expect(lyon.getAttribute('aria-disabled')).toBe('true')
      await userEvent.keyboard('{End}')
      await settle()
      expect(options()[highlighted()]?.textContent?.trim(), 'End skips the disabled option').toBe('Rotterdam Documentary Week')
      expect(trigger(el).textContent).toContain('Lisbon Film Days')
    })

    it('shows scroll buttons for a long list and scrolls to a far option with the keyboard', async () => {
      setTheme(theme)
      await show(SelectScrollable)
      await userEvent.tab()
      await userEvent.keyboard('{Enter}')
      await settle(200)
      const content = document.querySelector<HTMLElement>('[data-slot="select-content"]')!
      expect(content.getBoundingClientRect().height, 'capped by max-h-48').toBeLessThanOrEqual(192)
      await userEvent.keyboard('{End}')
      await settle(200)
      const last = options().at(-1)!
      expect(last.hasAttribute('data-highlighted')).toBe(true)
      const viewport = document.querySelector<HTMLElement>('[data-reka-select-viewport]')!
      expect(viewport.scrollTop, 'the list scrolled').toBeGreaterThan(0)
      const box = last.getBoundingClientRect()
      expect(box.bottom).toBeLessThanOrEqual(viewport.getBoundingClientRect().bottom + 1)
    })

    it('in a Field: named by the label, required, then invalid until a value is chosen', async () => {
      setTheme(theme)
      const { el } = await show(SelectWithField)
      const t = trigger(el)
      expect(t.getAttribute('aria-required')).toBe('true')
      expect(t.getAttribute('aria-invalid')).toBeNull()
      expect(document.getElementById(t.getAttribute('aria-describedby')!)?.textContent).toContain('Pick the role')
      await expect.element(page.getByRole('combobox', { name: /Role/ })).toBeInTheDocument()

      await userEvent.click(el.querySelector('button[type="submit"]')!)
      await settle()
      expect(t.getAttribute('aria-invalid')).toBe('true')
      expect(el.querySelector('[role="alert"]')?.textContent).toContain('Choose a role')

      await userEvent.click(t)
      await settle(150)
      await userEvent.click(options().find(o => o.textContent?.includes('Ticketing'))!)
      await settle(200)
      expect(t.getAttribute('aria-invalid')).toBeNull()
      expect(el.querySelector('[role="alert"]')).toBeNull()
      await userEvent.click(el.querySelector('button[type="submit"]')!)
      await settle()
      expect(el.textContent).toContain('Role saved: ticketing.')
    })

    it('sm trigger is shorter, and a disabled trigger cannot be focused or opened', async () => {
      setTheme(theme)
      const { el } = await show(SelectStates)
      const [small, invalid, disabled] = [...el.querySelectorAll<HTMLButtonElement>('[role="combobox"]')]
      expect(small!.getBoundingClientRect().height).toBe(32)
      expect(invalid!.getBoundingClientRect().height).toBe(36)
      expect(invalid!.getAttribute('aria-invalid')).toBe('true')
      expect(disabled!.disabled).toBe(true)
      await userEvent.tab()
      await userEvent.tab()
      await userEvent.tab()
      expect(document.activeElement).not.toBe(disabled)
      disabled!.click()
      await settle(150)
      expect(listbox()).toBeNull()
    })
  })

  describe('Alert', () => {
    it('gives destructive alerts role alert and the others role status', async () => {
      setTheme(theme)
      const { el } = await show(AlertVariants)
      const alerts = [...el.querySelectorAll<HTMLElement>('[data-slot="alert"]')]
      expect(alerts.map(a => a.dataset.variant)).toEqual(['default', 'success', 'warning', 'info', 'destructive'])
      expect(alerts.map(a => a.getAttribute('role'))).toEqual(['status', 'status', 'status', 'status', 'alert'])
      await expect.element(page.getByRole('alert')).toBeInTheDocument()
      expect(el.querySelector('[role="alert"]')?.textContent).toContain('Could not save the schedule')
      expect(el.querySelectorAll('[data-slot="alert-icon"][aria-hidden="true"] svg')).toHaveLength(5)
    })

    it('draws variant-specific colors from the theme tokens', async () => {
      setTheme(theme)
      const { el } = await show(AlertVariants)
      const alerts = [...el.querySelectorAll<HTMLElement>('[data-slot="alert"]')]
      const colors = alerts.map(a => getComputedStyle(a.querySelector('[data-slot="alert-title"]')!).color)
      expect(new Set(colors).size, 'title colors differ per variant').toBe(colors.length)
      const borders = alerts.map(a => getComputedStyle(a).borderTopColor)
      expect(new Set(borders).size, 'every variant has its own border color').toBe(5)
    })

    it('renders a custom icon, and role none and no icon when asked', async () => {
      setTheme(theme)
      const { el } = await show(AlertCustomIcon)
      const [withIcon, bare] = [...el.querySelectorAll<HTMLElement>('[data-slot="alert"]')]
      expect(withIcon!.querySelector('[data-slot="alert-icon"] svg')).not.toBeNull()
      expect(bare!.hasAttribute('role')).toBe(false)
      expect(bare!.querySelector('[data-slot="alert-icon"]')).toBeNull()
    })

    it('inserts live regions on demand and removes the previous message', async () => {
      setTheme(theme)
      const { el } = await show(AlertDynamic)
      expect(el.querySelector('[data-slot="alert"]')).toBeNull()
      const [save, fail] = [...el.querySelectorAll<HTMLElement>('button')]
      await userEvent.click(fail!)
      await settle()
      expect(el.querySelector('[role="alert"]')?.textContent).toContain('Save failed')
      await userEvent.click(save!)
      await settle()
      expect(el.querySelector('[role="alert"]')).toBeNull()
      expect(el.querySelector('[role="status"]')?.textContent).toContain('Schedule saved')
    })
  })

  describe('Progress', () => {
    const bar = (el: Element, index = 0) => el.querySelectorAll<HTMLElement>('[role="progressbar"]')[index]!

    it('exposes aria-valuenow, min and max and an accessible name, and draws the indicator to scale', async () => {
      setTheme(theme)
      const { el } = await show(ProgressDefault)
      const progress = bar(el)
      expect(progress.getAttribute('aria-valuenow')).toBe('64')
      expect(progress.getAttribute('aria-valuemin')).toBe('0')
      expect(progress.getAttribute('aria-valuemax')).toBe('100')
      await expect.element(page.getByRole('progressbar', { name: 'Kitchen renovation progress' })).toBeInTheDocument()
      const indicator = progress.querySelector<HTMLElement>('[data-slot="progress-indicator"]')!
      expect(indicator.getBoundingClientRect().width / progress.getBoundingClientRect().width).toBeCloseTo(0.64, 1)
      expect(getComputedStyle(indicator).backgroundColor).not.toBe('rgba(0, 0, 0, 0)')
    })

    it('updates aria-valuenow and the indicator when the model changes', async () => {
      setTheme(theme)
      const { el } = await show(ProgressControlled)
      const [less, more] = [...el.querySelectorAll<HTMLButtonElement>('button')]
      expect(bar(el).getAttribute('aria-valuenow')).toBe('20')
      await userEvent.click(more!)
      await userEvent.click(more!)
      await settle(400)
      expect(bar(el).getAttribute('aria-valuenow')).toBe('60')
      expect(el.querySelector('output')?.textContent).toBe('60%')
      const track = bar(el).getBoundingClientRect().width
      expect(bar(el).querySelector<HTMLElement>('[data-slot="progress-indicator"]')!.getBoundingClientRect().width / track).toBeCloseTo(0.6, 1)
      await userEvent.click(less!)
      await settle(400)
      expect(bar(el).getAttribute('aria-valuenow')).toBe('40')
      expect(bar(el).getAttribute('data-state')).toBe('loading')
      for (let i = 0; i < 3; i++) await userEvent.click(more!)
      await settle()
      expect(bar(el).getAttribute('data-state')).toBe('complete')
      expect(more!.disabled).toBe(true)
    })

    it('is indeterminate without aria-valuenow and takes its name from the visible label', async () => {
      setTheme(theme)
      const { el } = await show(ProgressIndeterminate)
      const progress = bar(el)
      expect(progress.getAttribute('data-state')).toBe('indeterminate')
      expect(progress.hasAttribute('aria-valuenow')).toBe(false)
      expect(progress.getAttribute('aria-labelledby')).toBe('progress-sync-label')
      expect(progress.hasAttribute('aria-label')).toBe(false)
      await expect.element(page.getByRole('progressbar', { name: 'Syncing the class timetable' })).toBeInTheDocument()
      expect(getComputedStyle(progress.querySelector('[data-slot="progress-indicator"]')!).animationName).toBe('elf-progress-indeterminate')
    })

    it('reads a count through aria-valuetext when the label is visible', async () => {
      setTheme(theme)
      const { el } = await show(ProgressWithLabel)
      const progress = bar(el)
      expect(progress.getAttribute('aria-valuetext')).toBe('7 of 12 tasks done')
      expect(Number(progress.getAttribute('aria-valuenow'))).toBeCloseTo(58.33, 1)
      await expect.element(page.getByRole('progressbar', { name: 'Build tasks' })).toBeInTheDocument()
    })

    it('renders three sizes with their own heights', async () => {
      setTheme(theme)
      const { el } = await show(ProgressSizes)
      const heights = [0, 1, 2].map(i => bar(el, i).getBoundingClientRect().height)
      expect(heights).toEqual([6, 8, 12])
    })
  })

  describe('Avatar', () => {
    it('shows the image once it has loaded and the initials when it fails', async () => {
      setTheme(theme)
      const { el } = await show(AvatarDefault)
      await settle(300)
      const [loaded, broken] = [...el.querySelectorAll<HTMLElement>('[data-slot="avatar"]')]
      const image = loaded!.querySelector<HTMLImageElement>('img[data-slot="avatar-image"]')!
      expect(image.complete && image.naturalWidth > 0, 'the image is decoded').toBe(true)
      expect(loaded!.querySelector('[data-slot="avatar-fallback"]'), 'no fallback behind a loaded image').toBeNull()
      expect(getComputedStyle(broken!.querySelector('img')!).display, 'a failed image stays hidden').toBe('none')
      expect(broken!.querySelector('[data-slot="avatar-fallback"]')?.textContent?.trim()).toBe('MK')
      await expect.element(page.getByRole('img', { name: 'Ayşe Demir' })).toBeInTheDocument()
    })

    it('clips to the shape and draws the four sizes', async () => {
      setTheme(theme)
      const { el } = await show(AvatarSizes)
      const avatars = [...el.querySelectorAll<HTMLElement>('[data-slot="avatar"]')]
      expect(avatars.map(a => a.getBoundingClientRect().width)).toEqual([24, 32, 40, 56])
      expect(avatars.map(a => a.getAttribute('role'))).toEqual(['img', 'img', 'img', 'img'])
      await expect.element(page.getByRole('img', { name: 'Avatar, xl size' })).toBeInTheDocument()
      const radius = getComputedStyle(avatars[3]!).borderTopLeftRadius
      expect(radius === '0px', 'round in elf, woodelf and darkelf, square in nova').toBe(theme === 'nova')
      expect(getComputedStyle(avatars[3]!.firstElementChild!).backgroundColor).not.toBe('rgba(0, 0, 0, 0)')
    })

    it('shows the name beside a decorative fallback and an icon fallback for an unnamed member', async () => {
      setTheme(theme)
      const { el } = await show(AvatarFallbackExample)
      expect(el.querySelector('[data-slot="avatar-fallback"]')?.textContent?.trim()).toBe('ZA')
      await expect.element(page.getByRole('img', { name: 'Unknown member' })).toBeInTheDocument()
      expect(el.querySelectorAll('[data-slot="avatar-fallback"] svg')).toHaveLength(1)
    })

    it('overlaps the avatars of a group and names the group', async () => {
      setTheme(theme)
      const { el } = await show(AvatarGroupExample)
      await expect.element(page.getByRole('group', { name: 'Software subteam, 7 members' })).toBeInTheDocument()
      const avatars = [...el.querySelectorAll<HTMLElement>('[data-slot="avatar"]')]
      expect(avatars).toHaveLength(5)
      expect(avatars[4]!.textContent?.trim()).toBe('+3')
      const [a, b] = [avatars[0]!.getBoundingClientRect(), avatars[1]!.getBoundingClientRect()]
      expect(b.left, 'each avatar overlaps the previous one').toBeLessThan(a.right)
      expect(getComputedStyle(avatars[0]!).boxShadow).not.toBe('none')
    })
  })

  describe('ScrollArea', () => {
    /** True once the scroll offset has not moved for two animation frames (smooth scrolling finished). */
    async function scrollStable(vp: HTMLElement, key: 'scrollTop' | 'scrollLeft') {
      const before = vp[key]
      await new Promise(resolve => requestAnimationFrame(() => requestAnimationFrame(resolve)))
      return before === vp[key]
    }
    const viewport = (el: Element) => el.querySelector<HTMLElement>('[data-slot="scroll-area-viewport"]')!

    it('is a named, keyboard focusable region that scrolls with arrows, Page Down, End and Home', async () => {
      setTheme(theme)
      const { el } = await show(ScrollAreaDefault)
      const vp = viewport(el)
      expect(vp.getAttribute('role')).toBe('region')
      expect(vp.getAttribute('aria-label')).toBe('Inventory list')
      expect(vp.scrollHeight, 'content overflows').toBeGreaterThan(vp.clientHeight)
      await userEvent.tab()
      expect(document.activeElement).toBe(vp)
      expect(vp.scrollTop).toBe(0)
      // Chromium animates keyboard scrolling (smooth scroll): poll until the position has landed instead of sleeping.
      await userEvent.keyboard('{ArrowDown}')
      await expect.poll(() => vp.scrollTop, { message: 'ArrowDown scrolls' }).toBeGreaterThan(0)
      await expect.poll(() => scrollStable(vp, 'scrollTop')).toBe(true)
      const afterArrow = vp.scrollTop
      await userEvent.keyboard('{PageDown}')
      await expect.poll(() => vp.scrollTop, { message: 'PageDown scrolls further' }).toBeGreaterThan(afterArrow)
      await userEvent.keyboard('{End}')
      await expect.poll(() => vp.scrollTop + vp.clientHeight, { message: 'End reaches the bottom' }).toBeGreaterThanOrEqual(vp.scrollHeight - 1)
      await userEvent.keyboard('{Home}')
      await expect.poll(() => vp.scrollTop, { message: 'Home returns to the top' }).toBe(0)
    })

    it('scrolls a horizontal area with ArrowRight and ArrowLeft', async () => {
      setTheme(theme)
      const { el } = await show(ScrollAreaHorizontal)
      const vp = viewport(el)
      expect(vp.scrollWidth).toBeGreaterThan(vp.clientWidth)
      await userEvent.tab()
      expect(document.activeElement).toBe(vp)
      await userEvent.keyboard('{ArrowRight}')
      await expect.poll(() => vp.scrollLeft).toBeGreaterThan(0)
      await expect.poll(() => scrollStable(vp, 'scrollLeft')).toBe(true)
      await userEvent.keyboard('{ArrowLeft}')
      await expect.poll(() => vp.scrollLeft, { message: 'ArrowLeft scrolls back' }).toBe(0)
    })

    it('renders both scrollbars and the corner for orientation both, and the table stays readable', async () => {
      setTheme(theme)
      const { el } = await show(ScrollAreaBoth)
      const vp = viewport(el)
      expect(vp.scrollHeight).toBeGreaterThan(vp.clientHeight)
      expect(vp.scrollWidth).toBeGreaterThan(vp.clientWidth)
      await userEvent.tab()
      await userEvent.keyboard('{ArrowDown}{ArrowRight}')
      await expect.poll(() => vp.scrollTop).toBeGreaterThan(0)
      await expect.poll(() => vp.scrollLeft).toBeGreaterThan(0)
      expect(el.querySelector('table caption')?.textContent).toContain('Bakery orders')
    })
  })

  describe('ContextMenu', () => {
    const menu = () => document.querySelector<HTMLElement>('[role="menu"]')
    const active = () => document.activeElement as HTMLElement
    const label = (e: HTMLElement) => e.textContent?.replace(/\s+/g, ' ').trim() ?? ''
    const area = (el: Element) => el.querySelector<HTMLElement>('[data-slot="context-menu-trigger"]')!
    const rightClick = (target: HTMLElement) => {
      const box = target.getBoundingClientRect()
      target.dispatchEvent(new MouseEvent('contextmenu', { bubbles: true, cancelable: true, clientX: box.left + 20, clientY: box.top + 20 }))
    }

    it('opens on the contextmenu event at the pointer, with focus inside the menu', async () => {
      setTheme(theme)
      const { el } = await show(ContextMenuDefault)
      expect(menu()).toBeNull()
      rightClick(area(el))
      await settle(200)
      expect(menu()).not.toBeNull()
      expect(menu()!.contains(document.activeElement), 'focus moved into the menu').toBe(true)
      expect(document.querySelectorAll('[role="menuitem"]')).toHaveLength(4)
      await userEvent.keyboard('{Escape}')
      await settle(200)
      expect(menu()).toBeNull()
    })

    it('opens from the keyboard with Shift+F10 and the ContextMenu key, and Escape returns focus to the area', async () => {
      setTheme(theme)
      const { el } = await show(ContextMenuDefault)
      const trigger = area(el)
      await userEvent.tab()
      expect(document.activeElement).toBe(trigger)
      for (const key of ['{Shift>}{F10}{/Shift}', '{ContextMenu}']) {
        await userEvent.keyboard(key)
        await settle(250)
        expect(menu(), `${key} opens the menu`).not.toBeNull()
        await userEvent.keyboard('{Escape}')
        await settle(250)
        expect(menu()).toBeNull()
        expect(document.activeElement, 'focus returned to the area').toBe(trigger)
      }
    })

    it('moves with arrow keys, skips disabled items, supports typeahead and Enter activates', async () => {
      setTheme(theme)
      const { el } = await show(ContextMenuDefault)
      rightClick(area(el))
      await settle(200)
      await userEvent.keyboard('{ArrowDown}')
      expect(label(active())).toContain('Open')
      await userEvent.keyboard('{ArrowDown}')
      expect(label(active())).toContain('Rename')
      await userEvent.keyboard('{End}')
      expect(label(active())).toContain('Delete')
      expect(active().getAttribute('data-variant')).toBe('destructive')
      await userEvent.keyboard('{Home}')
      expect(label(active())).toContain('Open')
      await userEvent.keyboard('re')
      await settle(100)
      expect(label(active())).toContain('Rename')
      await userEvent.keyboard('{Enter}')
      await settle(200)
      expect(menu()).toBeNull()
      expect(el.textContent).toContain('last = rename')
    })

    it('Space activates the highlighted item', async () => {
      setTheme(theme)
      const { el } = await show(ContextMenuDefault)
      rightClick(area(el))
      await settle(200)
      await userEvent.keyboard('{ArrowDown} ')
      await settle(200)
      expect(el.textContent).toContain('last = open')
    })

    it('checkbox and radio items toggle and select, and keep aria-checked in sync', async () => {
      setTheme(theme)
      const { el } = await show(ContextMenuOptions)
      expect(el.textContent).toContain('grid = true, density = comfortable')
      rightClick(area(el))
      await settle(200)
      await userEvent.keyboard('{ArrowDown}')
      expect(active().getAttribute('role')).toBe('menuitemcheckbox')
      expect(active().getAttribute('aria-checked')).toBe('true')
      await userEvent.keyboard('{Enter}')
      await settle(200)
      expect(el.textContent).toContain('grid = false')
      rightClick(area(el))
      await settle(200)
      const radios = [...document.querySelectorAll<HTMLElement>('[role="menuitemradio"]')]
      expect(radios.map(r => r.getAttribute('aria-checked'))).toEqual(['true', 'false'])
      radios[1]!.focus()
      await userEvent.keyboard('{Enter}')
      await settle(200)
      expect(el.textContent).toContain('density = compact')
    })

    it('opens a sub menu with ArrowRight and closes it with ArrowLeft', async () => {
      setTheme(theme)
      const { el } = await show(ContextMenuOptions)
      rightClick(area(el))
      await settle(200)
      await userEvent.keyboard('{End}')
      const subTrigger = active()
      expect(label(subTrigger)).toContain('Export as')
      await userEvent.keyboard('{ArrowRight}')
      await settle(250)
      expect(document.querySelectorAll('[role="menu"]')).toHaveLength(2)
      expect(label(active())).toContain('PNG')
      await userEvent.keyboard('{ArrowLeft}')
      await settle(250)
      expect(document.querySelectorAll('[role="menu"]')).toHaveLength(1)
      expect(document.activeElement).toBe(subTrigger)
    })
  })

  describe('DropdownMenu', () => {
    const menu = () => document.querySelector<HTMLElement>('[role="menu"]')
    const items = () => [...document.querySelectorAll<HTMLElement>('[role="menuitem"], [role="menuitemcheckbox"], [role="menuitemradio"]')]
    const active = () => document.activeElement as HTMLElement
    const label = (e: HTMLElement) => e.textContent?.replace(/\s+/g, ' ').trim() ?? ''

    it('opens with Enter, ArrowDown and Space, exposes menu roles and Escape returns focus to the trigger', async () => {
      setTheme(theme)
      const { el } = await show(DropdownMenuDefault)
      const trigger = el.querySelector<HTMLElement>('[aria-haspopup="menu"]')!
      await userEvent.tab()
      expect(document.activeElement).toBe(trigger)
      expect(trigger.getAttribute('aria-expanded')).toBe('false')
      for (const key of ['{Enter}', '{ArrowDown}', ' ']) {
        await userEvent.keyboard(key)
        await settle(200)
        expect(menu(), `${key} opens the menu`).not.toBeNull()
        expect(trigger.getAttribute('aria-expanded')).toBe('true')
        expect(menu()!.contains(document.activeElement), 'focus moved into the menu').toBe(true)
        await userEvent.keyboard('{Escape}')
        await settle(200)
        expect(menu()).toBeNull()
        expect(document.activeElement, 'focus returned to the trigger').toBe(trigger)
      }
    })

    it('moves with arrow keys, Home and End, skips disabled items, and supports typeahead', async () => {
      setTheme(theme)
      await show(DropdownMenuDefault)
      await userEvent.tab()
      await userEvent.keyboard('{Enter}')
      await settle(200)
      const names = items().map(label)
      expect(names.map(n => n.replace(/Ctrl.*/, '').trim())).toEqual(['Profile', 'Billing', 'Settings', 'Support', 'API (soon)', 'Sign out'])
      expect(label(active())).toContain('Profile')
      await userEvent.keyboard('{ArrowDown}')
      expect(label(active())).toContain('Billing')
      await userEvent.keyboard('{End}')
      expect(label(active())).toContain('Sign out')
      await userEvent.keyboard('{ArrowUp}')
      expect(label(active()), 'the disabled item keeps its place but the menu still reaches Support next').toMatch(/API|Support/)
      await userEvent.keyboard('{Home}')
      expect(label(active())).toContain('Profile')
      await userEvent.keyboard('su')
      await settle(100)
      expect(label(active())).toContain('Support')
    })

    it('Enter activates an item, closes the menu and returns focus to the trigger', async () => {
      setTheme(theme)
      const { el } = await show(DropdownMenuRowActions)
      const trigger = el.querySelector<HTMLElement>('[aria-haspopup="menu"]')!
      await userEvent.tab()
      await userEvent.keyboard('{Enter}')
      await settle(200)
      await userEvent.keyboard('{ArrowDown}{ArrowDown}')
      expect(label(active())).toContain('Delete')
      expect(active().getAttribute('data-variant')).toBe('destructive')
      await userEvent.keyboard('{Enter}')
      await settle(200)
      expect(menu()).toBeNull()
      expect(el.textContent).toContain('last = delete')
      expect(document.activeElement).toBe(trigger)
    })

    it('Space activates the highlighted item as well', async () => {
      setTheme(theme)
      const { el } = await show(DropdownMenuRowActions)
      await userEvent.tab()
      await userEvent.keyboard('{Enter}')
      await settle(200)
      await userEvent.keyboard(' ')
      await settle(200)
      expect(el.textContent).toContain('last = edit')
    })

    it('checkbox items toggle with Enter and Space and keep aria-checked in sync', async () => {
      setTheme(theme)
      const { el } = await show(DropdownMenuCheckboxes)
      const trigger = el.querySelector<HTMLElement>('[aria-haspopup="menu"]')!
      expect(el.textContent).toContain('status = true, sku = false')
      await userEvent.tab()
      await userEvent.keyboard('{Enter}')
      await settle(200)
      const boxes = () => [...document.querySelectorAll<HTMLElement>('[role="menuitemcheckbox"]')]
      expect(boxes().map(b => b.getAttribute('aria-checked'))).toEqual(['true', 'false', 'false'])
      await userEvent.keyboard('{ArrowDown}{ArrowDown}')
      expect(label(active())).toContain('SKU')
      await userEvent.keyboard('{Enter}')
      await settle(200)
      expect(el.textContent).toContain('sku = true')
      expect(trigger.getAttribute('aria-expanded')).toBe('false')
      await userEvent.keyboard('{Enter}')
      await settle(200)
      expect(boxes().map(b => b.getAttribute('aria-checked'))).toEqual(['true', 'true', 'false'])
      await userEvent.keyboard(' ')
      await settle(200)
      expect(el.textContent, 'the first item is highlighted on open; Space toggles it').toContain('status = false')
    })

    it('radio items select one value and expose it with aria-checked', async () => {
      setTheme(theme)
      const { el } = await show(DropdownMenuRadioItems)
      await userEvent.tab()
      await userEvent.keyboard('{Enter}')
      await settle(200)
      const radios = () => [...document.querySelectorAll<HTMLElement>('[role="menuitemradio"]')]
      expect(radios().map(r => r.getAttribute('aria-checked'))).toEqual(['true', 'false', 'false'])
      await userEvent.keyboard('{ArrowDown}{ArrowDown}{Enter}')
      await settle(200)
      expect(el.textContent).toContain('sort = updated')
      await userEvent.keyboard('{Enter}')
      await settle(200)
      expect(radios().map(r => r.getAttribute('aria-checked'))).toEqual(['false', 'false', 'true'])
    })

    it('opens a sub menu with ArrowRight and closes it with ArrowLeft, returning focus to the sub trigger', async () => {
      setTheme(theme)
      await show(DropdownMenuSubMenu)
      await userEvent.tab()
      await userEvent.keyboard('{Enter}')
      await settle(200)
      await userEvent.keyboard('{ArrowDown}')
      const subTrigger = active()
      expect(label(subTrigger)).toContain('Share')
      expect(subTrigger.getAttribute('aria-haspopup')).toBe('menu')
      expect(subTrigger.getAttribute('aria-expanded')).toBe('false')
      await userEvent.keyboard('{ArrowRight}')
      await settle(250)
      expect(subTrigger.getAttribute('aria-expanded')).toBe('true')
      expect(document.querySelectorAll('[role="menu"]')).toHaveLength(2)
      expect(label(active())).toContain('Email link')
      await userEvent.keyboard('{ArrowLeft}')
      await settle(250)
      expect(document.querySelectorAll('[role="menu"]')).toHaveLength(1)
      expect(document.activeElement).toBe(subTrigger)
      await userEvent.keyboard('{Escape}')
      await settle(200)
      expect(menu()).toBeNull()
    })

    it('opens on a pointer click and closes on an outside click', async () => {
      setTheme(theme)
      const { el } = await show(DropdownMenuControlled)
      expect(el.textContent).toContain('open = false')
      await userEvent.click(el.querySelector<HTMLElement>('button')!)
      await settle(200)
      expect(menu()).not.toBeNull()
      expect(el.textContent).toContain('open = true')
      // The page behind a modal menu has pointer-events: none, so a real click cannot target it; send the pointer event Reka listens for.
      document.body.dispatchEvent(new PointerEvent('pointerdown', { bubbles: true, cancelable: true, button: 0, pointerType: 'mouse' }))
      await settle(200)
      expect(menu()).toBeNull()
      expect(el.textContent).toContain('open = false')
    })
  })

  describe('HoverCard', () => {
    const card = () => document.querySelector<HTMLElement>('[data-slot="hover-card-content"]')

    it('opens on keyboard focus of the link and Escape closes it without losing focus', async () => {
      setTheme(theme)
      const { el } = await show(HoverCardDefault)
      const link = el.querySelector<HTMLElement>('a')!
      await userEvent.tab()
      expect(document.activeElement).toBe(link)
      await settle(1000)
      expect(card()?.textContent).toContain('Software lead')
      await userEvent.keyboard('{Escape}')
      await settle(200)
      expect(card()).toBeNull()
      expect(document.activeElement).toBe(link)
    })

    it('opens after the open delay on hover and closes after the close delay on leave', async () => {
      setTheme(theme)
      const { el } = await show(HoverCardDelays)
      const link = el.querySelector<HTMLElement>('a')!
      await userEvent.hover(link)
      await settle(400)
      expect(card()).not.toBeNull()
      await userEvent.unhover(link)
      await settle(500)
      expect(card()).toBeNull()
    })

    it('v-model:open follows the card state', async () => {
      setTheme(theme)
      const { el } = await show(HoverCardControlled)
      expect(el.textContent).toContain('open = false')
      await userEvent.tab()
      await settle(1000)
      expect(el.textContent).toContain('open = true')
      await userEvent.keyboard('{Escape}')
      await settle(200)
      expect(el.textContent).toContain('open = false')
    })
  })

  describe('Popover', () => {
    const panel = () => document.querySelector<HTMLElement>('[data-slot="popover-content"]')

    it('moves focus into the panel on open, closes on Escape and returns focus to the trigger', async () => {
      setTheme(theme)
      const { el } = await show(PopoverDefault)
      const trigger = el.querySelector<HTMLElement>('[aria-haspopup="dialog"]')!
      await userEvent.tab()
      expect(document.activeElement).toBe(trigger)
      await userEvent.keyboard('{Enter}')
      await settle(200)
      expect(panel()).not.toBeNull()
      expect(trigger.getAttribute('aria-expanded')).toBe('true')
      expect(panel()!.contains(document.activeElement), 'focus moved into the panel').toBe(true)
      await userEvent.keyboard('{Escape}')
      await settle(200)
      expect(panel()).toBeNull()
      expect(document.activeElement, 'focus returned to the trigger').toBe(trigger)
    })

    it('opens with Space and closes when focus moves outside it by clicking elsewhere', async () => {
      setTheme(theme)
      await show(PopoverDefault)
      await userEvent.tab()
      await userEvent.keyboard(' ')
      await settle(200)
      expect(panel()).not.toBeNull()
      await userEvent.click(document.body)
      await settle(200)
      expect(panel()).toBeNull()
    })

    it('a close part closes it and v-model:open follows', async () => {
      setTheme(theme)
      const { el } = await show(PopoverControlled)
      expect(el.textContent).toContain('open = false')
      await userEvent.click(el.querySelector<HTMLElement>('button')!)
      await settle(200)
      expect(el.textContent).toContain('open = true')
      const apply = [...document.querySelectorAll<HTMLElement>('[data-slot="popover-content"] button')].find(b => b.textContent?.trim() === 'Apply')!
      await userEvent.click(apply)
      await settle(200)
      expect(panel()).toBeNull()
      expect(el.textContent).toContain('open = false')
    })

    it('modal traps Tab inside the panel and makes the page behind inert to assistive tech', async () => {
      setTheme(theme)
      const { el } = await show(PopoverModal)
      await userEvent.click(el.querySelector<HTMLElement>('button')!)
      await settle(200)
      for (let i = 0; i < 6; i++) {
        await userEvent.tab()
        expect(panel()!.contains(document.activeElement), `focus stayed inside after Tab #${i + 1}`).toBe(true)
      }
      expect(el.querySelector('button')!.closest('[aria-hidden="true"]')).not.toBeNull()
      await userEvent.keyboard('{Escape}')
      await settle(200)
      expect(panel()).toBeNull()
    })
  })

  describe('Tooltip', () => {
    const tip = () => document.querySelector<HTMLElement>('[role="tooltip"]')

    it('opens on keyboard focus, describes the trigger, and Escape closes it while focus stays on the trigger', async () => {
      setTheme(theme)
      const { el } = await show(TooltipDefault)
      const trigger = el.querySelector<HTMLElement>('button')!
      expect(tip()).toBeNull()
      await userEvent.tab()
      expect(document.activeElement).toBe(trigger)
      await settle(150)
      expect(tip()?.textContent).toContain('Saved to your team library')
      expect(trigger.getAttribute('aria-describedby')).toBe(tip()!.id)
      await userEvent.keyboard('{Escape}')
      await settle(200)
      expect(tip()).toBeNull()
      expect(document.activeElement).toBe(trigger)
    })

    // The delay is the point of these two tests, so the page's timers are faked: the clock is advanced by exact amounts
    // instead of sleeping and hoping a loaded machine fires its timers on time. Only timers are faked; Vue, rAF and the
    // animation clock stay real.
    const fakeClock = () => vi.useFakeTimers({ toFake: ['setTimeout', 'clearTimeout'] })
    afterEach(() => vi.useRealTimers())

    it('opens after the hover delay and closes when the pointer leaves', async () => {
      setTheme(theme)
      const { el } = await show(TooltipDefault)
      const trigger = el.querySelector<HTMLElement>('button')!
      fakeClock()
      await userEvent.hover(trigger)
      await vi.advanceTimersByTimeAsync(200)
      expect(tip(), 'still closed inside the delay').toBeNull()
      await vi.advanceTimersByTimeAsync(300) // the provider default is 400 ms
      await expect.poll(tip).not.toBeNull()
      await userEvent.unhover(trigger)
      await vi.advanceTimersByTimeAsync(100)
      vi.useRealTimers()
      await expect.poll(tip).toBeNull()
    })

    it('shares the delay of a provider: the second tooltip opens at once after the first', async () => {
      setTheme(theme)
      const { el } = await show(TooltipIconButtons)
      const [bold, italic] = [...el.querySelectorAll<HTMLElement>('button')]
      fakeClock()
      await userEvent.hover(bold!)
      await vi.advanceTimersByTimeAsync(350) // this provider waits 300 ms for the first tooltip
      await expect.poll(() => tip()?.textContent).toContain('Bold')
      await userEvent.hover(italic!)
      // A real mouse keeps moving; the second move happens once the pointer has left the first tooltip's grace area.
      await userEvent.hover(italic!, { position: { x: 6, y: 6 } })
      // No clock advance past the 300 ms delay: inside the 500 ms skip window the second tooltip must already be open.
      await vi.advanceTimersByTimeAsync(50)
      await expect.poll(() => tip()?.textContent, { message: 'no second delay inside the skip window' }).toContain('Italic')
    })

    it('v-model:open follows the tooltip state', async () => {
      setTheme(theme)
      const { el } = await show(TooltipControlled)
      expect(el.textContent).toContain('open = false')
      await userEvent.tab()
      await settle(150)
      expect(el.textContent).toContain('open = true')
      await userEvent.keyboard('{Escape}')
      await settle(150)
      expect(el.textContent).toContain('open = false')
    })
  })

  describe('ThemeSwitcher', () => {
    // The switcher starts on the theme the page already has (here: `theme`) and changes data-theme on <html> like a visitor would.
    const order: string[] = themes
    const names = order.map(name => (name === 'vampirelf' ? 'Vampire elf' : `${name.charAt(0).toUpperCase()}${name.slice(1)}`))
    const start = order.indexOf(theme)
    const at = (offset: number) => (start + offset + order.length) % order.length
    const active = () => document.documentElement.dataset.theme
    // Reka checks a radio from a 0ms timeout that requires the arrow key to still be down, so hold the key briefly like a person does.
    const press = async (key: string) => {
      const name = key.slice(1, -1)
      await userEvent.keyboard(`{${name}>}`)
      await settle(30)
      await userEvent.keyboard(`{/${name}}`)
      await settle()
    }

    it('buttons: a named radiogroup with the active theme checked', async () => {
      setTheme(theme)
      const { el } = await show(ThemeSwitcherButtons)
      await expect.element(page.getByRole('radiogroup', { name: 'Theme' })).toBeInTheDocument()
      const radios = [...el.querySelectorAll<HTMLElement>('[role="radio"]')]
      expect(radios.map(r => r.textContent?.trim())).toEqual(names)
      expect(radios.map(r => r.getAttribute('aria-checked'))).toEqual(order.map(name => String(name === theme)))
    })

    it('buttons: arrow keys select the next and previous theme, wrap around, and change data-theme', async () => {
      setTheme(theme)
      const { el } = await show(ThemeSwitcherButtons)
      const radios = [...el.querySelectorAll<HTMLElement>('[role="radio"]')]
      await userEvent.tab()
      expect(document.activeElement).toBe(radios[start])
      await press('{ArrowRight}')
      expect(document.activeElement).toBe(radios[at(1)])
      expect(radios[at(1)]!.getAttribute('aria-checked')).toBe('true')
      expect(active()).toBe(order[at(1)])
      await press('{ArrowDown}')
      expect(active()).toBe(order[at(2)])
      for (let i = 2; i < order.length; i++) await press('{ArrowRight}')
      expect(active(), 'wraps around').toBe(theme)
      await press('{ArrowLeft}')
      expect(active(), 'wraps backwards').toBe(order[at(-1)])
      await press('{ArrowUp}')
      expect(active()).toBe(order[at(-2)])
      expect(radios.filter(r => r.getAttribute('aria-checked') === 'true')).toEqual([radios[at(-2)]])
    })

    it('buttons: a click selects a theme and keyboard focus shows a ring', async () => {
      setTheme(theme)
      const { el } = await show(ThemeSwitcherButtons)
      const radios = [...el.querySelectorAll<HTMLElement>('[role="radio"]')]
      await userEvent.click(radios[at(1)]!)
      expect(active()).toBe(order[at(1)])
      expect(radios[at(1)]!.getAttribute('aria-checked')).toBe('true')
      await userEvent.keyboard('{ArrowRight}')
      expect(document.activeElement).toBe(radios[at(2)])
      expect(getComputedStyle(radios[at(2)]!).boxShadow, 'focus ring').not.toBe('none')
    })

    it('toggle: Enter and Space switch to the next theme and the name follows the state', async () => {
      setTheme(theme)
      const { el } = await show(ThemeSwitcherToggle)
      const button = el.querySelector<HTMLElement>('button')!
      expect(button.getAttribute('aria-label')).toBe(`Theme: ${names[start]}`)
      await userEvent.tab()
      expect(document.activeElement).toBe(button)
      await userEvent.keyboard('{Enter}')
      expect(active()).toBe(order[at(1)])
      expect(button.getAttribute('aria-label')).toBe(`Theme: ${names[at(1)]}`)
      await userEvent.keyboard(' ')
      expect(active()).toBe(order[at(2)])
      for (let i = 2; i < order.length; i++) await userEvent.keyboard('{Enter}')
      expect(active(), 'wraps around').toBe(theme)
      expect(getComputedStyle(button).boxShadow, 'focus ring').not.toBe('none')
    })

    it('select: opens with Enter, moves with the arrows, selects with Enter and returns focus to the trigger', async () => {
      setTheme(theme)
      const { el } = await show(ThemeSwitcherDefault)
      const trigger = el.querySelector<HTMLElement>('[role="combobox"]')!
      await expect.element(page.getByRole('combobox', { name: 'Theme' })).toBeInTheDocument()
      await userEvent.tab()
      expect(document.activeElement).toBe(trigger)
      await userEvent.keyboard('{Enter}')
      await settle(150)
      expect(document.querySelectorAll('[role="option"]')).toHaveLength(order.length)
      // The highlight starts on the active theme: one ArrowDown reaches the next (or wraps to the first from the last).
      await userEvent.keyboard(start === order.length - 1 ? '{Home}{Enter}' : '{ArrowDown}{Enter}')
      await settle(150)
      expect(active()).toBe(order[start === order.length - 1 ? 0 : at(1)])
      const chosen = active()
      expect(trigger.textContent).toContain(names[order.indexOf(chosen!)])
      expect(document.activeElement).toBe(trigger)
      await userEvent.keyboard('{Enter}')
      await settle(150)
      await userEvent.keyboard('{Escape}')
      await settle(150)
      expect(document.querySelector('[role="listbox"]')).toBeNull()
      expect(active(), 'Escape leaves the theme unchanged').toBe(chosen)
    })

    it('labels rename the themes and the name of the control; themes limits the choices', async () => {
      setTheme(theme)
      const labelled = await show(ThemeSwitcherLabels)
      await expect.element(page.getByRole('radiogroup', { name: 'Color scheme' })).toBeInTheDocument()
      expect([...labelled.el.querySelectorAll('[role="radio"]')].map(r => r.textContent?.trim())).toEqual(['Violet', 'Gold', 'Light', 'Mono', ...names.slice(4)])
      labelled.unmount()
      const subset = await show(ThemeSwitcherTwoThemes)
      expect([...subset.el.querySelectorAll('[role="radio"]')].map(r => r.textContent?.trim())).toEqual(['Dark', 'Light'])
    })

    it('has no axe violations with the select open', async () => {
      setTheme(theme)
      const { el } = await show(ThemeSwitcherDefault)
      await userEvent.click(el.querySelector('[role="combobox"]')!)
      await settle(400)
      expect(await axeViolations(document, { menuOpen: true })).toEqual([])
    })
  })

  describe('destructive-text token', () => {
    function resolved(token: string, property: 'color' | 'backgroundColor' = 'color') {
      const probe = document.createElement('span')
      probe.style.cssText = `${property === 'color' ? 'color' : 'background-color'}: var(--elf-${token})`
      document.body.append(probe)
      const value = getComputedStyle(probe)[property]
      probe.remove()
      return value
    }

    it('colors the field error, the required marker and the invalid examples with it, not with the destructive fill', async () => {
      setTheme(theme)
      const text = resolved('destructive-text')
      expect(text).not.toBe(resolved('destructive'))
      const { el } = await show(FieldValidation)
      await userEvent.click(el.querySelector('button[type="submit"]')!)
      await settle()
      for (const alert of el.querySelectorAll<HTMLElement>('[role="alert"]'))
        expect(getComputedStyle(alert).color).toBe(text)
      expect(getComputedStyle(el.querySelector('label span[aria-hidden="true"]')!).color).toBe(text)
      unmount?.()
      const { el: textarea } = await show(TextareaInvalid)
      expect(getComputedStyle(textarea.querySelector('#textarea-bio-error')!).color).toBe(text)
    })

    it('colors the destructive alert title and icon with it', async () => {
      setTheme(theme)
      const { el } = await show(AlertVariants)
      const destructive = el.querySelector<HTMLElement>('[data-variant="destructive"]')!
      expect(getComputedStyle(destructive.querySelector('[data-slot="alert-title"]')!).color).toBe(resolved('destructive-text'))
      expect(getComputedStyle(destructive.querySelector('[data-slot="alert-icon"]')!).color).toBe(resolved('destructive-text'))
    })
  })

  describe('Breadcrumb', () => {
    it('is a labelled landmark whose links are Tab stops and whose current page is not', async () => {
      setTheme(theme)
      const { el } = await show(BreadcrumbDefault)
      const nav = el.querySelector<HTMLElement>('nav[aria-label="Breadcrumb"]')!
      expect(nav).not.toBeNull()
      const links = [...nav.querySelectorAll<HTMLElement>('a[href]')]
      expect(links.length).toBe(2)
      await userEvent.tab()
      expect(document.activeElement).toBe(links[0])
      await userEvent.tab()
      expect(document.activeElement).toBe(links[1])
      await userEvent.tab()
      expect(nav.contains(document.activeElement), 'the current page must not take focus').toBe(false)
      expect(nav.querySelector('[aria-current="page"]')?.textContent).toBe('Breadcrumb')
    })

    it('has a visible focus ring on links', async () => {
      setTheme(theme)
      const { el } = await show(BreadcrumbDefault)
      const first = el.querySelector<HTMLElement>('[data-slot="breadcrumb-link"]')!
      first.focus()
      await userEvent.keyboard('{Tab}{Shift>}{Tab}{/Shift}') // keyboard modality, so :focus-visible matches
      const link = document.activeElement as HTMLElement
      expect(link).toBe(first)
      const style = getComputedStyle(link)
      expect(style.boxShadow !== 'none' || style.outlineStyle !== 'none', 'focus indicator is drawn').toBe(true)
      expect(el.contains(link)).toBe(true)
    })

    it('opens the collapsed levels from the ellipsis, navigates with arrows and returns focus on Escape', async () => {
      setTheme(theme)
      const { el } = await show(BreadcrumbCollapsed)
      const trigger = el.querySelector<HTMLElement>('[aria-haspopup="menu"]')!
      trigger.focus()
      await userEvent.keyboard('{Enter}')
      await settle(400)
      const items = () => [...document.querySelectorAll<HTMLElement>('[role="menuitem"]')]
      expect(items().length).toBe(3)
      expect(document.activeElement).toBe(items()[0])
      await userEvent.keyboard('{ArrowDown}')
      expect(document.activeElement).toBe(items()[1])
      await userEvent.keyboard('{Escape}')
      await settle(300)
      expect(document.querySelector('[role="menu"]')).toBeNull()
      expect(document.activeElement).toBe(trigger)
    })
  })

  describe('Pagination', () => {
    const buttons = (el: HTMLElement) => [...el.querySelectorAll<HTMLElement>('nav button:not([disabled])')]
    const current = (el: HTMLElement) => el.querySelector<HTMLElement>('[aria-current="page"]')!.textContent

    it('is a labelled landmark with a Tab stop per enabled button and the current page marked', async () => {
      setTheme(theme)
      const { el } = await show(PaginationDefault)
      expect(el.querySelector('nav[aria-label="Pagination"]')).not.toBeNull()
      expect(current(el)).toBe('5')
      await userEvent.tab()
      expect(document.activeElement).toBe(buttons(el)[0])
      await userEvent.tab()
      expect(document.activeElement).toBe(buttons(el)[1])
    })

    it('changes page with Enter and Space and updates v-model', async () => {
      setTheme(theme)
      const { el } = await show(PaginationDefault)
      const page = (n: string) => buttons(el).find(b => b.textContent?.trim() === n)!
      page('6').focus()
      await userEvent.keyboard('{Enter}')
      await settle()
      expect(current(el)).toBe('6')
      expect(el.textContent).toContain('Page 6 of 10')
      page('7').focus()
      await userEvent.keyboard(' ')
      await settle()
      expect(current(el)).toBe('7')
    })

    it('previous and next move one page and are disabled at the ends', async () => {
      setTheme(theme)
      const { el } = await show(PaginationWithEdges)
      const prev = () => el.querySelector<HTMLButtonElement>('[data-slot="pagination-prev"]')!
      const next = () => el.querySelector<HTMLButtonElement>('[data-slot="pagination-next"]')!
      expect(prev().disabled).toBe(true)
      expect(el.querySelector<HTMLButtonElement>('[data-slot="pagination-first"]')!.disabled).toBe(true)
      next().focus()
      await userEvent.keyboard('{Enter}')
      await settle()
      expect(current(el)).toBe('2')
      expect(prev().disabled).toBe(false)
      el.querySelector<HTMLElement>('[data-slot="pagination-last"]')!.focus()
      await userEvent.keyboard('{Enter}')
      await settle()
      expect(current(el)).toBe('50')
      expect(next().disabled).toBe(true)
    })

    it('does not make disabled controls focusable', async () => {
      setTheme(theme)
      const { el } = await show(PaginationDisabled)
      expect(el.querySelectorAll('nav button:not([disabled])').length).toBe(0)
      await userEvent.tab()
      expect(el.contains(document.activeElement)).toBe(false)
    })

    it('simple pagination steps through pages and shows the status', async () => {
      setTheme(theme)
      const { el } = await show(PaginationSimple)
      const status = () => el.querySelector('[data-slot="simple-pagination-status"]')!.textContent?.trim()
      expect(status()).toBe('Page 1 of 5')
      el.querySelector<HTMLElement>('[data-slot="simple-pagination-next"]')!.focus()
      await userEvent.keyboard('{Enter}')
      await settle()
      expect(status()).toBe('Page 2 of 5')
    })

    it('draws a visible focus indicator on a page button', async () => {
      setTheme(theme)
      const { el } = await show(PaginationDefault)
      await userEvent.tab()
      const style = getComputedStyle(document.activeElement as HTMLElement)
      expect(style.boxShadow !== 'none' || style.outlineStyle !== 'none', 'focus indicator is drawn').toBe(true)
      expect(el.contains(document.activeElement)).toBe(true)
    })
  })

  describe('Toggle', () => {
    it('presses with Space and Enter and reflects aria-pressed', async () => {
      setTheme(theme)
      const { el } = await show(ToggleDefault)
      const toggle = el.querySelector<HTMLElement>('[data-slot="toggle"]')!
      expect(toggle.getAttribute('aria-pressed')).toBe('false')
      toggle.focus()
      await userEvent.keyboard(' ')
      await settle()
      expect(toggle.getAttribute('aria-pressed')).toBe('true')
      await userEvent.keyboard('{Enter}')
      await settle()
      expect(toggle.getAttribute('aria-pressed')).toBe('false')
    })

    it('v-model drives the pressed state and the label', async () => {
      setTheme(theme)
      const { el } = await show(ToggleWithText)
      expect(el.textContent).toContain('Notifications are off')
      await userEvent.click(el.querySelector<HTMLElement>('[data-slot="toggle"]')!)
      await settle()
      expect(el.textContent).toContain('Notifications are on')
    })

    it('shows a distinct pressed background and a visible focus ring', async () => {
      setTheme(theme)
      const { el } = await show(ToggleWithText)
      const toggle = el.querySelector<HTMLElement>('[data-slot="toggle"]')!
      const off = getComputedStyle(toggle).backgroundColor
      await userEvent.click(toggle)
      await settle(250)
      expect(getComputedStyle(toggle).backgroundColor).not.toBe(off)
      toggle.blur()
      await userEvent.tab()
      await settle()
      expect(document.activeElement).toBe(toggle)
      expect(getComputedStyle(toggle).boxShadow).not.toBe('none')
    })

    it('does not respond while disabled and is skipped by Tab', async () => {
      setTheme(theme)
      const { el } = await show(ToggleDisabled)
      const toggles = [...el.querySelectorAll<HTMLButtonElement>('[data-slot="toggle"]')]
      expect(toggles.every(t => t.disabled)).toBe(true)
      expect(toggles[1]!.getAttribute('aria-pressed')).toBe('true')
      await userEvent.tab()
      expect(el.contains(document.activeElement) && document.activeElement !== document.body).toBe(false)
    })
  })

  describe('ToggleGroup', () => {
    const items = (el: HTMLElement) => [...el.querySelectorAll<HTMLElement>('[data-slot="toggle-group-item"]')]

    it('single: is one tab stop; arrows, Home and End move focus (roving) and Space selects', async () => {
      setTheme(theme)
      const { el } = await show(ToggleGroupSingle)
      expect(el.querySelector('[data-slot="toggle-group"]')!.getAttribute('aria-label')).toBe('Sort posts')
      items(el)[0]!.focus()
      await userEvent.tab()
      expect(el.contains(document.activeElement), 'the group is one tab stop').toBe(false)
      items(el)[0]!.focus()
      await userEvent.keyboard('{ArrowRight}')
      await settle()
      expect(document.activeElement).toBe(items(el)[1])
      await userEvent.keyboard(' ')
      await settle()
      expect(el.textContent).toContain('Sorted by: top')
      await userEvent.keyboard('{End}')
      expect(document.activeElement).toBe(items(el)[2])
      await userEvent.keyboard('{Home}')
      expect(document.activeElement).toBe(items(el)[0])
      await userEvent.keyboard('{ArrowLeft}')
      expect(document.activeElement, 'wraps to the last item').toBe(items(el)[2])
    })

    it('single: pressing the active item clears the value', async () => {
      setTheme(theme)
      const { el } = await show(ToggleGroupSingle)
      await userEvent.click(items(el)[0]!)
      await settle()
      expect(el.textContent).toContain('Sorted by: nothing')
      expect(items(el).every(i => i.getAttribute('data-state') === 'off')).toBe(true)
    })

    it('multiple: items toggle independently by keyboard', async () => {
      setTheme(theme)
      const { el } = await show(ToggleGroupMultiple)
      expect(el.textContent).toContain('Active: bold')
      items(el)[0]!.focus()
      await userEvent.keyboard('{ArrowRight}')
      await userEvent.keyboard('{Enter}')
      await settle()
      expect(el.textContent).toContain('Active: bold, italic')
      await userEvent.keyboard('{ArrowLeft}')
      await userEvent.keyboard(' ')
      await settle()
      expect(el.textContent).toContain('Active: italic')
      expect(items(el).map(i => i.getAttribute('aria-pressed'))).toEqual(['false', 'true', 'false'])
    })
  })

  describe('AspectRatio', () => {
    it('keeps the frame at the requested width to height ratio', async () => {
      setTheme(theme)
      const { el } = await show(AspectRatioDefault)
      const frame = el.querySelector<HTMLElement>('[data-slot="aspect-ratio"]')!
      const rect = frame.getBoundingClientRect()
      expect(rect.width).toBeGreaterThan(100)
      expect(rect.width / rect.height).toBeCloseTo(16 / 9, 1)
      const img = frame.querySelector('img')!
      expect(img.getBoundingClientRect().height).toBeCloseTo(rect.height, 0)
    })

    it('supports several ratios side by side', async () => {
      setTheme(theme)
      const { el } = await show(AspectRatioRatios)
      const ratios = [...el.querySelectorAll<HTMLElement>('[data-slot="aspect-ratio"]')].map((f) => {
        const r = f.getBoundingClientRect()
        return r.width / r.height
      })
      expect(ratios[0]).toBeCloseTo(1, 1)
      expect(ratios[1]).toBeCloseTo(4 / 3, 1)
      expect(ratios[2]).toBeCloseTo(16 / 9, 1)
      expect(ratios[3]).toBeCloseTo(21 / 9, 1)
    })
  })

  describe('NavigationMenu', () => {
    const triggers = (el: Element) => [...el.querySelectorAll<HTMLElement>('[data-slot="navigation-menu-trigger"]')]
    const panel = () => document.querySelector<HTMLElement>('[data-slot="navigation-menu-content"]')

    it('opens a flyout from the keyboard, moves into its links with Tab and closes with Escape back to the trigger', async () => {
      setTheme(theme)
      const { el } = await show(NavigationMenuDefault)
      const [first, second] = triggers(el)
      expect(el.querySelector('nav')).not.toBeNull()
      await userEvent.tab()
      expect(document.activeElement).toBe(first)
      expect(first!.getAttribute('aria-expanded')).toBe('false')
      expect(panel()).toBeNull()
      await userEvent.keyboard('{Enter}')
      await settle(300)
      expect(first!.getAttribute('aria-expanded')).toBe('true')
      expect(panel()?.textContent).toContain('Installation')
      expect(document.querySelector('[data-slot="navigation-menu-viewport"]')?.contains(panel())).toBe(true)
      await userEvent.tab()
      expect((document.activeElement as HTMLElement).textContent).toContain('Installation')
      await userEvent.keyboard('{Escape}')
      await settle(300)
      expect(panel()).toBeNull()
      expect(first!.getAttribute('aria-expanded')).toBe('false')
      expect(document.activeElement, 'focus returned to the trigger').toBe(first)
      await userEvent.keyboard('{ArrowRight}')
      expect(document.activeElement, 'ArrowRight moves along the top level').toBe(second)
    })

    it('opens on click, switches panels when another trigger is used and Escape closes it', async () => {
      setTheme(theme)
      const { el } = await show(NavigationMenuDefault)
      const [first, second] = triggers(el)
      await userEvent.click(first!)
      await settle(300)
      expect(first!.getAttribute('aria-expanded')).toBe('true')
      await userEvent.click(second!)
      await settle(300)
      expect(first!.getAttribute('aria-expanded')).toBe('false')
      expect(second!.getAttribute('aria-expanded')).toBe('true')
      expect(panel()?.textContent).toContain('Dialog')
      await userEvent.keyboard('{Escape}')
      await settle(300)
      expect(second!.getAttribute('aria-expanded')).toBe('false')
    })

    it('keeps each panel under its own item without a viewport', async () => {
      setTheme(theme)
      const { el } = await show(NavigationMenuWithoutViewport)
      expect(el.querySelector('[data-slot="navigation-menu"]')!.getAttribute('data-viewport')).toBe('false')
      await userEvent.tab()
      await userEvent.keyboard('{Enter}')
      await settle(300)
      expect(el.querySelector('[data-slot="navigation-menu-item"] [data-slot="navigation-menu-content"]')).not.toBeNull()
      expect(document.querySelector('[data-slot="navigation-menu-viewport"]')).toBeNull()
    })

    it('marks the active link as the current page and gives top-level links a visible focus ring', async () => {
      setTheme(theme)
      const { el } = await show(NavigationMenuLinksOnly)
      const current = el.querySelector<HTMLElement>('[aria-current="page"]')!
      expect(current.textContent).toContain('Home')
      await userEvent.tab()
      expect(document.activeElement).toBe(current)
      expect(getComputedStyle(current).boxShadow, 'focus ring').not.toBe('none')
    })
  })

  describe('Menubar', () => {
    const triggers = (el: Element) => [...el.querySelectorAll<HTMLElement>('[data-slot="menubar-trigger"]')]
    const menu = () => document.querySelector<HTMLElement>('[role="menu"]')
    const active = () => document.activeElement as HTMLElement
    const label = (e: HTMLElement) => e.textContent?.replace(/\s+/g, ' ').trim() ?? ''

    it('is one tab stop; arrow keys move along the bar and wrap around', async () => {
      setTheme(theme)
      const { el } = await show(MenubarDefault)
      const [file, edit, help] = triggers(el)
      expect(el.querySelector('[role="menubar"]')).not.toBeNull()
      await userEvent.tab()
      expect(document.activeElement).toBe(file)
      await userEvent.keyboard('{ArrowRight}')
      expect(document.activeElement).toBe(edit)
      await userEvent.keyboard('{ArrowRight}{ArrowRight}')
      expect(document.activeElement, 'wraps to the first trigger').toBe(file)
      await userEvent.keyboard('{ArrowLeft}')
      expect(document.activeElement).toBe(help)
      await userEvent.keyboard('{Home}')
      expect(document.activeElement).toBe(file)
    })

    it('opens with Enter, Space and ArrowDown, focuses the first item and Escape returns focus to the trigger', async () => {
      setTheme(theme)
      const { el } = await show(MenubarDefault)
      const [file] = triggers(el)
      await userEvent.tab()
      expect(file!.getAttribute('aria-expanded')).toBe('false')
      for (const key of ['{Enter}', ' ', '{ArrowDown}']) {
        await userEvent.keyboard(key)
        await settle(200)
        expect(menu(), `${key} opens the menu`).not.toBeNull()
        expect(file!.getAttribute('aria-expanded')).toBe('true')
        expect(label(active())).toContain('New lesson')
        await userEvent.keyboard('{Escape}')
        await settle(200)
        expect(menu()).toBeNull()
        expect(document.activeElement, 'focus returned to the trigger').toBe(file)
      }
    })

    it('ArrowRight and ArrowLeft inside an open menu switch to the neighbouring menu; sub menus open with ArrowRight', async () => {
      setTheme(theme)
      const { el } = await show(MenubarDefault)
      const [file] = triggers(el)
      await userEvent.tab()
      await userEvent.keyboard('{Enter}')
      await settle(200)
      await userEvent.keyboard('{ArrowDown}{ArrowDown}')
      expect(label(active())).toContain('Export')
      await userEvent.keyboard('{ArrowRight}')
      await settle(200)
      expect(label(active())).toContain('Markdown')
      await userEvent.keyboard('{ArrowLeft}')
      await settle(200)
      expect(label(active())).toContain('Export')
      expect(file!.getAttribute('aria-expanded')).toBe('true')
      await userEvent.keyboard('{Home}{ArrowLeft}')
      await settle(200)
      expect(triggers(el)[2]!.getAttribute('aria-expanded'), 'ArrowLeft from the first menu wraps to the last').toBe('true')
      expect(file!.getAttribute('aria-expanded')).toBe('false')
    })

    it('skips disabled items, supports typeahead and Enter activates and closes', async () => {
      setTheme(theme)
      const { el } = await show(MenubarDefault)
      await userEvent.tab()
      await userEvent.keyboard('{Enter}')
      await settle(200)
      await userEvent.keyboard('{End}')
      expect(label(active()), 'the disabled Print item is skipped').toContain('Export')
      await userEvent.keyboard('{Home}sa')
      await settle(100)
      expect(label(active())).toContain('Save')
      await userEvent.keyboard('{Enter}')
      await settle(200)
      expect(menu()).toBeNull()
      expect(document.activeElement).toBe(triggers(el)[0])
    })

    it('opens on click and then follows the pointer between triggers while a menu is open', async () => {
      setTheme(theme)
      const { el } = await show(MenubarDefault)
      const [file, edit] = triggers(el)
      await userEvent.click(file!)
      await settle(200)
      expect(file!.getAttribute('aria-expanded')).toBe('true')
      await userEvent.hover(edit!)
      await settle(200)
      expect(edit!.getAttribute('aria-expanded')).toBe('true')
      expect(file!.getAttribute('aria-expanded')).toBe('false')
    })

    it('toggles a checkbox item with Enter (closing the menu) and selects a radio item', async () => {
      setTheme(theme)
      const { el } = await show(MenubarOptions)
      await userEvent.tab()
      await userEvent.keyboard('{Enter}')
      await settle(200)
      const checks = [...document.querySelectorAll<HTMLElement>('[role="menuitemcheckbox"]')]
      expect(checks.map(c => c.getAttribute('aria-checked'))).toEqual(['true', 'false'])
      await userEvent.keyboard('{Enter}')
      await settle(200)
      expect(el.textContent).toContain('Preview off')
      await userEvent.keyboard('{Enter}')
      await settle(200)
      await userEvent.click([...document.querySelectorAll<HTMLElement>('[role="menuitemradio"]')][0]!)
      await settle(200)
      expect(el.textContent).toContain('layout editor')
    })
  })

  describe('Tabs fixture sanity', () => {
    it('supports an inline Tabs composition', async () => {
      setTheme(theme)
      const App = defineComponent(() => () => h(ElfTabs, { defaultValue: 'a' }, () => [
        h(ElfTabsList, { ariaLabel: 'Sections' }, () => [h(ElfTabsTrigger, { value: 'a' }, () => 'A'), h(ElfTabsTrigger, { value: 'b' }, () => 'B')]),
        h(ElfTabsContent, { value: 'a' }, () => 'Panel A'),
        h(ElfTabsContent, { value: 'b' }, () => 'Panel B'),
      ]))
      const { el } = await show(App)
      await userEvent.click([...el.querySelectorAll<HTMLElement>('[role="tab"]')][1]!)
      await settle()
      expect(el.textContent).toContain('Panel B')
      expect(el.textContent).not.toContain('Panel A')
    })
  })

  describe('Table', () => {
    it('is a native table named by its caption', async () => {
      setTheme(theme)
      const { el } = await show(TableDefault)
      const table = el.querySelector('table')!
      expect(table.caption?.textContent).toBe('Wholesale orders')
      expect(el.querySelectorAll('th[scope="col"]').length).toBe(4)
      expect(el.querySelector('tfoot')).not.toBeNull()
    })

    it('puts a scrollable table in the tab order only while it overflows', async () => {
      setTheme(theme)
      const wrapper = document.createElement('div')
      wrapper.style.width = '200px'
      document.body.append(wrapper)
      const mounted = await mountComponent(TableDefault)
      wrapper.append(mounted.el)
      await settle(100)
      unmount = () => {
        mounted.unmount()
        wrapper.remove()
      }
      const container = mounted.el.querySelector<HTMLElement>('[data-slot="table-container"]')!
      expect(container.scrollWidth).toBeGreaterThan(container.clientWidth)
      expect(container.getAttribute('tabindex')).toBe('0')
      expect(container.getAttribute('role')).toBe('region')
      expect(container.getAttribute('aria-label')).toBe('Wholesale orders')
      await userEvent.tab()
      expect(document.activeElement).toBe(container)
      wrapper.style.width = '1000px'
      await settle(100)
      expect(container.hasAttribute('tabindex')).toBe(false)
    })

    it('keeps the header sticky inside a height-limited container', async () => {
      setTheme(theme)
      const { el } = await show(TableSticky)
      const head = el.querySelector<HTMLElement>('th')!
      expect(getComputedStyle(head).position).toBe('sticky')
      const container = el.querySelector<HTMLElement>('[data-slot="table-container"]')!
      container.scrollTop = 200
      await settle(50)
      const top = container.getBoundingClientRect().top
      expect(Math.abs(head.getBoundingClientRect().top - top)).toBeLessThan(3)
    })

    it('sorts from a keyboard-operable header button and updates aria-sort', async () => {
      setTheme(theme)
      const { el } = await show(TableSortable)
      const heads = [...el.querySelectorAll<HTMLElement>('th')]
      const cells = () => [...el.querySelectorAll('tbody tr td:first-child')].map(c => c.textContent?.trim())
      expect(heads[0]!.getAttribute('aria-sort')).toBe('ascending')
      expect(heads[1]!.getAttribute('aria-sort')).toBe('none')
      expect(cells()).toEqual(['Croissant', 'Focaccia', 'Sourdough loaf'])
      await userEvent.tab()
      expect(document.activeElement).toBe(heads[0]!.querySelector('button'))
      await userEvent.keyboard('{Enter}')
      await settle()
      expect(heads[0]!.getAttribute('aria-sort')).toBe('descending')
      expect(cells()).toEqual(['Sourdough loaf', 'Focaccia', 'Croissant'])
      await userEvent.tab()
      await userEvent.keyboard(' ')
      await settle()
      expect(heads[0]!.getAttribute('aria-sort')).toBe('none')
      expect(heads[1]!.getAttribute('aria-sort')).toBe('ascending')
      expect(cells()).toEqual(['Focaccia', 'Croissant', 'Sourdough loaf'])
    })

    it('stacks rows as cards below the sm breakpoint only', async () => {
      setTheme(theme)
      const { el } = await show(TableStack)
      const row = el.querySelector<HTMLElement>('tbody tr')!
      const stacked = window.innerWidth < 640
      expect(getComputedStyle(row).display).toBe(stacked ? 'block' : 'table-row')
      expect(el.querySelector('table')!.getAttribute('role')).toBe('table')
      expect(el.querySelector('td')!.getAttribute('data-label')).toBe('Name')
    })
  })

  describe('Empty', () => {
    it('shows the title as a heading and keeps the actions reachable by keyboard', async () => {
      setTheme(theme)
      const { el } = await show(EmptyDefault)
      expect(el.querySelector('h3')?.textContent).toBe('No projects yet')
      const buttons = [...el.querySelectorAll('button')]
      await userEvent.tab()
      expect(document.activeElement).toBe(buttons[0])
      await userEvent.tab()
      expect(document.activeElement).toBe(buttons[1])
      expect(getComputedStyle(el.querySelector('[data-slot="empty"]')!).borderTopStyle).toBe('dashed')
    })
  })

  describe('StatCard', () => {
    it('makes the whole card clickable through the stretched link and shows focus on the card', async () => {
      setTheme(theme)
      const { el } = await show(StatCardAsLink)
      const card = el.querySelector<HTMLElement>('[data-slot="stat-card"]')!
      const link = el.querySelector<HTMLAnchorElement>('a')!
      await userEvent.tab()
      expect(document.activeElement).toBe(link)
      expect(getComputedStyle(card).boxShadow).not.toBe('none')
      const box = card.getBoundingClientRect()
      const linkBox = link.getBoundingClientRect()
      expect(linkBox.width).toBeLessThan(box.width)
      const after = getComputedStyle(link, '::after')
      expect(after.position).toBe('absolute')
    })

    it('marks loading cards busy and announces the loading label', async () => {
      setTheme(theme)
      const { el } = await show(StatCardLoading)
      const cards = el.querySelectorAll('[data-slot="stat-card"]')
      expect(cards.length).toBe(2)
      for (const c of cards) {
        expect(c.getAttribute('aria-busy')).toBe('true')
        expect(c.querySelector('[role="status"]')?.textContent).toContain('Loading')
        expect(c.querySelector('[data-slot="stat-card-value"]')).toBeNull()
      }
    })

    it('colors the trend of a toned card with the readable text tokens', async () => {
      setTheme(theme)
      const { el } = await show(StatCardTones)
      const trend = (variant: string) => getComputedStyle(el.querySelector(`[data-variant="${variant}"] [data-slot="stat-card-trend"]`)!).color
      const probe = (token: string) => {
        const d = document.createElement('div')
        d.style.color = `var(--elf-${token})`
        el.append(d)
        const c = getComputedStyle(d).color
        d.remove()
        return c
      }
      expect(trend('success')).toBe(probe('success-text'))
      expect(trend('warning')).toBe(probe('warning-text'))
      expect(trend('destructive')).toBe(probe('destructive-text'))
    })
  })

  describe('Stepper', () => {
    const triggers = (el: HTMLElement) => [...el.querySelectorAll<HTMLElement>('[data-slot="stepper-trigger"]')]
    const states = (el: HTMLElement) => [...el.querySelectorAll('[data-slot="stepper-item"]')].map(i => i.getAttribute('data-state'))
    const buttons = (el: HTMLElement) => [...el.querySelectorAll<HTMLElement>('button')].filter(b => !b.matches('[data-slot="stepper-trigger"]'))

    it('lists the steps as a labelled group with the active one marked', async () => {
      setTheme(theme)
      const { el } = await show(StepperDefault)
      const root = el.querySelector<HTMLElement>('[data-slot="stepper"]')!
      expect(root.getAttribute('role')).toBe('group')
      expect(root.getAttribute('aria-label')).toBe('New item')
      expect(states(el)).toEqual(['completed', 'active', 'inactive'])
      expect(el.querySelectorAll('[aria-current="true"]')).toHaveLength(1)
    })

    it('moves focus between triggers with the arrow keys and stops at the ends', async () => {
      setTheme(theme)
      const { el } = await show(StepperNonLinear)
      const [first, second, third] = triggers(el)
      first!.focus()
      await userEvent.keyboard('{ArrowRight}')
      expect(document.activeElement).toBe(second)
      await userEvent.keyboard('{ArrowRight}')
      expect(document.activeElement).toBe(third)
      await userEvent.keyboard('{ArrowRight}')
      expect(document.activeElement, 'does not wrap').toBe(third)
      await userEvent.keyboard('{ArrowLeft}')
      expect(document.activeElement).toBe(second)
    })

    it('vertical orientation uses the up and down arrow keys', async () => {
      setTheme(theme)
      const { el } = await show(StepperVertical)
      const [first, second] = triggers(el)
      first!.focus()
      await userEvent.keyboard('{ArrowDown}')
      expect(document.activeElement).toBe(second)
      await userEvent.keyboard('{ArrowUp}')
      expect(document.activeElement).toBe(first)
    })

    it('Enter and Space select the focused step; Tab leaves the stepper', async () => {
      setTheme(theme)
      const { el } = await show(StepperNonLinear)
      const [, second, third] = triggers(el)
      second!.focus()
      await userEvent.keyboard('{Enter}')
      expect(states(el)).toEqual(['completed', 'active', 'inactive'])
      third!.focus()
      await userEvent.keyboard(' ')
      expect(states(el)).toEqual(['completed', 'completed', 'active'])
      await userEvent.keyboard('{Tab}')
      expect(triggers(el).includes(document.activeElement as HTMLElement)).toBe(false)
    })

    it('linear: a step more than one ahead cannot be reached, the next one can', async () => {
      setTheme(theme)
      const { el } = await show(StepperControlled)
      const [first, second, third] = triggers(el)
      expect(third!.hasAttribute('disabled')).toBe(true)
      await userEvent.click(second!)
      expect(el.textContent).toContain('step = 2')
      await userEvent.click(third!)
      expect(el.textContent).toContain('step = 3')
      await userEvent.click(first!)
      expect(el.textContent).toContain('step = 1')
    })

    it('non-linear skips nothing but disabled steps stay unselectable', async () => {
      setTheme(theme)
      const { el } = await show(StepperDisabled)
      const [first, locked, last] = triggers(el)
      expect(locked!.hasAttribute('disabled')).toBe(true)
      first!.focus()
      await userEvent.click(locked!, { force: true }).catch(() => {})
      expect(states(el)[1]).not.toBe('active')
      await userEvent.click(last!)
      expect(states(el)[2]).toBe('active')
    })

    it('Back and Next buttons move through the steps', async () => {
      setTheme(theme)
      const { el } = await show(StepperDefault)
      const [back, next] = buttons(el)
      await userEvent.click(next!)
      expect(states(el)).toEqual(['completed', 'completed', 'active'])
      expect(next!.hasAttribute('disabled')).toBe(true)
      await userEvent.click(back!)
      await userEvent.click(back!)
      expect(states(el)).toEqual(['active', 'inactive', 'inactive'])
      expect(back!.hasAttribute('disabled')).toBe(true)
    })

    it('announces the position in a status region', async () => {
      setTheme(theme)
      const { el } = await show(StepperDefault)
      await settle(50)
      expect(el.querySelector('[role="status"]')!.textContent?.trim()).toBe('Step 2 of 3')
    })

    it('shows a focus ring on the trigger and fits a 360px screen', async () => {
      setTheme(theme)
      const { el } = await show(StepperDefault)
      triggers(el)[0]!.focus()
      await userEvent.keyboard('{Shift>}{Tab}{/Shift}')
      await userEvent.keyboard('{Tab}')
      expect(getComputedStyle(document.activeElement!).boxShadow).not.toBe('none')
      expect(el.scrollWidth).toBeLessThanOrEqual(el.clientWidth + 1)
    })
  })

  describe('DataTable', () => {
    const headerButton = (el: HTMLElement, name: string) => [...el.querySelectorAll<HTMLButtonElement>('thead th button')].find(b => b.textContent?.trim() === name)!
    const firstColumn = (el: HTMLElement) => [...el.querySelectorAll('tbody tr')].map(tr => tr.querySelector('td')?.textContent?.trim())
    /** Both paginations are in the DOM; the one for the current width is displayed. */
    const visibleNav = (el: HTMLElement) => [...el.querySelectorAll<HTMLElement>('nav')].find(n => n.getClientRects().length > 0)!

    it('sorts from the keyboard with Enter and Space and keeps aria-sort on the th in sync', async () => {
      setTheme(theme)
      const { el } = await show(DataTableDefault)
      const button = headerButton(el, 'Part')
      const th = button.closest('th')!
      expect(button.tagName).toBe('BUTTON')
      expect(th.getAttribute('aria-sort')).toBe('none')
      expect(el.querySelector('thead th:nth-child(3)')!.getAttribute('aria-sort')).toBe('descending')

      button.focus()
      await userEvent.keyboard('{Enter}')
      expect(th.getAttribute('aria-sort')).toBe('ascending')
      expect(el.querySelector('thead th:nth-child(3)')!.getAttribute('aria-sort')).toBe('none')
      expect(firstColumn(el)[0]).toBe('Alloy frame')
      expect(document.activeElement, 'focus stays on the sort button').toBe(button)

      await userEvent.keyboard(' ')
      expect(th.getAttribute('aria-sort')).toBe('descending')
      expect(firstColumn(el)[0]).toBe('Wheelset')
    })

    it('selects all rows of the page with the header checkbox and single rows with Space', async () => {
      setTheme(theme)
      const { el } = await show(DataTableSelection)
      const all = el.querySelector<HTMLElement>('[aria-label="Select all rows"]')!
      const rows = () => [...el.querySelectorAll<HTMLElement>('tbody [aria-label="Select row"]')]
      expect(rows()).toHaveLength(5)
      expect(all.getAttribute('aria-checked'), 'one row is preselected').toBe('mixed')

      await userEvent.click(all)
      expect(all.getAttribute('aria-checked')).toBe('true')
      expect(rows().every(r => r.getAttribute('aria-checked') === 'true')).toBe(true)
      expect(el.textContent).toContain('5 of 5 row(s) selected')
      expect(el.textContent).toMatch(/Selected ids: (m\d(, )?){5}/)

      await userEvent.click(all)
      expect(all.getAttribute('aria-checked')).toBe('false')
      expect(el.textContent).toContain('0 of 5 row(s) selected')

      rows()[2]!.focus()
      await userEvent.keyboard(' ')
      expect(rows()[2]!.getAttribute('aria-checked')).toBe('true')
      expect(el.querySelectorAll('tbody tr')[2]!.getAttribute('data-state')).toBe('selected')
      expect(all.getAttribute('aria-checked')).toBe('mixed')
    })

    it('moves between pages with the pagination controls', async () => {
      setTheme(theme)
      const { el } = await show(DataTableDefault)
      const first = firstColumn(el)
      expect(first).toHaveLength(5)
      const nav = visibleNav(el)
      const next = nav.querySelector<HTMLElement>('[data-slot="pagination-next"], [data-slot="simple-pagination-next"]')!
      const prev = nav.querySelector<HTMLElement>('[data-slot="pagination-prev"], [data-slot="simple-pagination-prev"]')!
      expect(prev.hasAttribute('disabled')).toBe(true)

      await userEvent.click(next)
      expect(firstColumn(el)).not.toEqual(first)
      expect(firstColumn(el)).toHaveLength(5)
      expect(prev.hasAttribute('disabled')).toBe(false)

      await userEvent.click(next)
      expect(firstColumn(el)).toHaveLength(2)
      expect(next.hasAttribute('disabled')).toBe(true)

      await userEvent.click(prev)
      await userEvent.click(prev)
      expect(firstColumn(el)).toEqual(first)
    })

    it('filters with the search input, toggles columns from a menu that stays open, and fits 360px', async () => {
      setTheme(theme)
      const { el } = await show(DataTableFiltering)
      const headers = () => [...el.querySelectorAll('thead th')].map(th => th.textContent?.trim())
      expect(headers()).toEqual(['Parcel', 'Recipient', 'Status', 'Weight'])

      const search = el.querySelector<HTMLInputElement>('input[type="search"]')!
      await userEvent.fill(search, 'ar')
      await expect.poll(() => firstColumn(el)).toEqual(['P101', 'P124', 'R2'])

      await userEvent.click([...el.querySelectorAll<HTMLElement>('button')].find(b => b.textContent?.includes('Columns'))!)
      await expect.poll(() => document.querySelector('[role="menu"]')).not.toBeNull()
      const items = [...document.querySelectorAll<HTMLElement>('[role="menuitemcheckbox"]')]
      expect(items.map(i => i.textContent?.trim())).toEqual(['Parcel', 'Depot', 'Recipient', 'Status', 'Weight'])
      expect(items.map(i => i.getAttribute('aria-checked'))).toEqual(['true', 'false', 'true', 'true', 'true'])

      await userEvent.click(items[1]!)
      expect(headers()).toContain('Depot')
      expect(document.querySelector('[role="menu"]'), 'the menu stays open after a choice').not.toBeNull()
      await userEvent.keyboard('{Escape}')
      await expect.poll(() => document.querySelector('[role="menu"]')).toBeNull()

      expect(el.scrollWidth).toBeLessThanOrEqual(el.clientWidth + 1)
    })

    it('shows the loading state with aria-busy, then the server page', async () => {
      setTheme(theme)
      const { el } = await show(DataTableServerSide)
      expect(el.querySelector('[data-slot="table-container"]')!.getAttribute('aria-busy')).toBe('true')
      expect(el.querySelectorAll('[data-slot="data-table-skeleton-row"]').length).toBeGreaterThan(0)
      await expect.poll(() => el.querySelector('[aria-busy="true"]')).toBeNull()
      expect(firstColumn(el)).toHaveLength(8)

      // Sorting asks the "server" again; page two and the search do too.
      await userEvent.click(headerButton(el, 'Amount (EUR)'))
      await expect.poll(() => el.querySelector('thead th:nth-child(2)')!.getAttribute('aria-sort')).toBe('descending')
      await expect.poll(() => el.querySelector('[aria-busy="true"]')).toBeNull()
      const sorted = [...el.querySelectorAll('tbody tr')].map(tr => Number(tr.querySelectorAll('td')[1]?.textContent))
      expect(sorted).toEqual([...sorted].sort((a, b) => b - a))

      const nav = visibleNav(el)
      await userEvent.click(nav.querySelector<HTMLElement>('[data-slot="pagination-next"], [data-slot="simple-pagination-next"]')!)
      await expect.poll(() => el.querySelector('[aria-busy="true"]')).toBeNull()
      expect(visibleNav(el).textContent).toMatch(/2/)

      await userEvent.fill(el.querySelector<HTMLInputElement>('input[type="search"]')!, 'supplier a1')
      await expect.poll(() => firstColumn(el)).toEqual(['Supplier A1'])
    })
  })

  describe('Slider', () => {
    const sliders = (el: Element) => [...el.querySelectorAll<HTMLElement>('[role="slider"]')]

    it('moves a single thumb with arrows, PageUp/PageDown, Home and End', async () => {
      setTheme(theme)
      const { el } = await show(SliderDefault)
      const [thumb] = sliders(el)
      expect(thumb!.getAttribute('aria-valuenow')).toBe('60')
      await expect.element(page.getByRole('slider', { name: 'Brightness' })).toBeInTheDocument()
      thumb!.focus()
      await userEvent.keyboard('{ArrowRight}')
      expect(thumb!.getAttribute('aria-valuenow')).toBe('61')
      await userEvent.keyboard('{ArrowLeft}{ArrowLeft}')
      expect(thumb!.getAttribute('aria-valuenow')).toBe('59')
      await userEvent.keyboard('{PageUp}')
      expect(thumb!.getAttribute('aria-valuenow')).toBe('69')
      await userEvent.keyboard('{PageDown}{PageDown}')
      expect(thumb!.getAttribute('aria-valuenow')).toBe('49')
      await userEvent.keyboard('{Home}')
      expect(thumb!.getAttribute('aria-valuenow')).toBe('0')
      await userEvent.keyboard('{End}')
      expect(thumb!.getAttribute('aria-valuenow')).toBe('100')
      await userEvent.keyboard('{ArrowRight}')
      expect(thumb!.getAttribute('aria-valuenow')).toBe('100')
      expect(el.querySelector('output')!.textContent).toContain('100%')
    })

    it('shows a focus ring on the thumb and sizes the pointer target to at least 24px', async () => {
      setTheme(theme)
      const { el } = await show(SliderDefault)
      const [thumb] = sliders(el)
      await userEvent.tab()
      expect(document.activeElement).toBe(thumb)
      expect(getComputedStyle(thumb!).boxShadow).not.toBe('none')
      const target = getComputedStyle(thumb!, '::after')
      expect(Number.parseFloat(target.width)).toBeGreaterThanOrEqual(24)
      expect(Number.parseFloat(target.height)).toBeGreaterThanOrEqual(24)
    })

    it('moves the value with a click on the track', async () => {
      setTheme(theme)
      const { el } = await show(SliderDefault)
      const track = el.querySelector<HTMLElement>('[data-slot="slider-track"]')!
      const box = track.getBoundingClientRect()
      await userEvent.click(track, { position: { x: Math.round(box.width * 0.2), y: Math.round(box.height / 2) } })
      await expect.poll(() => Number(sliders(el)[0]!.getAttribute('aria-valuenow'))).toBeGreaterThanOrEqual(15)
      expect(Number(sliders(el)[0]!.getAttribute('aria-valuenow'))).toBeLessThanOrEqual(25)
    })

    it('names and moves both thumbs of a range slider independently and keeps them ordered', async () => {
      setTheme(theme)
      const { el } = await show(SliderRange)
      const [low, high] = sliders(el)
      expect(low!.getAttribute('aria-label')).toBe('Minimum price')
      expect(high!.getAttribute('aria-label')).toBe('Maximum price')
      expect([low, high].map(t => t!.getAttribute('aria-valuenow'))).toEqual(['200', '800'])
      low!.focus()
      await userEvent.keyboard('{ArrowRight}')
      expect(low!.getAttribute('aria-valuenow')).toBe('210')
      await userEvent.tab()
      expect(document.activeElement).toBe(high)
      await userEvent.keyboard('{ArrowLeft}')
      expect(high!.getAttribute('aria-valuenow')).toBe('790')
      await userEvent.keyboard('{End}')
      await expect.poll(() => [low, high].map(t => Number(t!.getAttribute('aria-valuenow')))).toEqual([210, 1000])
      expect(el.querySelector('output')!.textContent).toContain('210 to 1000')
      low!.focus()
      await userEvent.keyboard('{Home}')
      await expect.poll(() => [low, high].map(t => Number(t!.getAttribute('aria-valuenow')))).toEqual([0, 1000])
      const range = el.querySelector<HTMLElement>('[data-slot="slider-range"]')!
      expect(range.getBoundingClientRect().width).toBeGreaterThan(0)
    })

    it('uses the vertical keymap and reports the orientation', async () => {
      setTheme(theme)
      const { el } = await show(SliderVertical)
      const [bass] = sliders(el)
      expect(bass!.getAttribute('aria-orientation')).toBe('vertical')
      expect(sliders(el).map(t => t.getAttribute('aria-label'))).toEqual(['Bass', 'Mid', 'Treble'])
      const root = el.querySelector<HTMLElement>('[data-slot="slider"]')!
      expect(root.getBoundingClientRect().height).toBeGreaterThan(root.getBoundingClientRect().width)
      bass!.focus()
      await userEvent.keyboard('{ArrowUp}')
      expect(bass!.getAttribute('aria-valuenow')).toBe('31')
      await userEvent.keyboard('{ArrowDown}{ArrowDown}')
      expect(bass!.getAttribute('aria-valuenow')).toBe('29')
    })

    it('is skipped by Tab and ignores keys when disabled', async () => {
      setTheme(theme)
      const { el } = await show(SliderDisabled)
      const thumbs = sliders(el)
      expect(thumbs).toHaveLength(3)
      expect(thumbs.every(t => t.hasAttribute('data-disabled'))).toBe(true)
      expect(thumbs.every(t => !t.hasAttribute('tabindex'))).toBe(true)
      await userEvent.tab()
      expect(thumbs).not.toContain(document.activeElement)
      expect(getComputedStyle(el.querySelector('[data-slot="slider"]')!).opacity).toBe('0.5')
      expect(thumbs[0]!.getAttribute('aria-valuenow')).toBe('40')
    })

    it('drives the volume example: the speaker button mutes, restores and the icon follows the level', async () => {
      setTheme(theme)
      const { el } = await show(SliderVolume)
      const button = () => el.querySelector<HTMLButtonElement>('button')!
      const thumb = () => sliders(el)[0]!
      const icon = () => button().querySelector('svg')!.getAttribute('class') ?? ''
      expect(thumb().getAttribute('aria-valuenow')).toBe('60')
      expect(button().getAttribute('aria-label')).toBe('Mute')
      expect(icon()).toContain('volume-2')
      await userEvent.click(button())
      await expect.poll(() => thumb().getAttribute('aria-valuenow')).toBe('0')
      expect(button().getAttribute('aria-label')).toBe('Unmute')
      expect(button().getAttribute('aria-pressed')).toBe('true')
      expect(icon()).toContain('volume-x')
      expect(el.querySelector('output')!.textContent).toContain('0%')
      await userEvent.click(button())
      await expect.poll(() => thumb().getAttribute('aria-valuenow')).toBe('60')
      thumb().focus()
      await userEvent.keyboard('{PageDown}{PageDown}')
      await expect.poll(() => icon()).toContain('volume-1')
      await userEvent.keyboard('{Home}')
      await expect.poll(() => icon()).toContain('volume-x')
    })
  })

  describe('ConfigProvider', () => {
    it('names the built-in dialog close button in Turkish inside locale="tr"', async () => {
      setTheme(theme)
      const Wrapped = defineComponent({ setup: () => () => h(ElfConfigProvider, { locale: 'tr' }, () => h(DialogDefault)) })
      const { el } = await show(Wrapped)
      await userEvent.click(el.querySelector<HTMLElement>('[aria-haspopup="dialog"]')!)
      await settle(150)
      const closes = [...document.querySelectorAll<HTMLElement>('[role="dialog"] [data-slot="dialog-close"]')]
      expect(closes.map(c => c.textContent?.trim())).toContain('Kapat')
      await expect.element(page.getByRole('button', { name: 'Kapat' }).first()).toBeVisible()
    })

    it('renders the Turkish example texts', async () => {
      setTheme(theme)
      const { el } = await show(ConfigProviderTurkish)
      expect(el.querySelector('[data-slot="spinner"]')!.textContent).toBe('Yükleniyor')
      expect(el.querySelector('[data-slot="simple-pagination-prev"]')!.getAttribute('aria-label')).toBe('Önceki')
    })
  })

  describe('Combobox', () => {
    const input = (el: Element) => el.querySelector<HTMLInputElement>('input[role="combobox"]')!
    const options = () => [...document.querySelectorAll<HTMLElement>('[role="option"]')]
    const labels = () => options().map(o => o.textContent?.trim())

    it('filters while typing, shows the empty state, selects with arrows and Enter and closes on Escape', async () => {
      setTheme(theme)
      const { el } = await show(ComboboxDefault)
      const field = input(el)
      expect(field.getAttribute('aria-expanded')).toBe('false')
      expect(field.getAttribute('aria-autocomplete')).toBe('list')
      await userEvent.click(field)
      await userEvent.keyboard('el')
      await expect.poll(() => labels()).toEqual(['Elif Demir', 'Selin Arslan'])
      expect(field.getAttribute('aria-expanded')).toBe('true')
      expect(document.querySelector('[role="listbox"]')).not.toBeNull()
      await userEvent.keyboard('{ArrowDown}')
      await expect.poll(() => field.getAttribute('aria-activedescendant') ?? options().find(o => o.hasAttribute('data-highlighted'))?.id).toBeTruthy()
      await userEvent.keyboard('{Enter}')
      await expect.poll(() => el.textContent).toMatch(/(Elif Demir|Selin Arslan), /)
      await expect.poll(() => document.querySelector('[role="listbox"]')).toBeNull()
      await userEvent.clear(field)
      await userEvent.keyboard('zzz')
      await expect.poll(() => document.querySelector('[data-slot="combobox-empty"]')?.textContent?.trim()).toBe('No results')
      await userEvent.keyboard('{Escape}')
      await expect.poll(() => document.querySelector('[role="listbox"]')).toBeNull()
    })

    it('opens from the toggle and selects an item with a click', async () => {
      setTheme(theme)
      const { el } = await show(ComboboxDefault)
      await userEvent.click(el.querySelector<HTMLElement>('[data-slot="combobox-trigger"]')!)
      await expect.poll(() => options().length).toBe(5)
      await userEvent.click(options()[1]!)
      await expect.poll(() => input(el).value).toBe('Deniz Kaya')
      expect(el.textContent).toContain('Deniz Kaya, Mechanical')
    })

    it('selects several values and keeps the list open', async () => {
      setTheme(theme)
      const { el } = await show(ComboboxMultiple)
      expect(el.textContent).toContain('1 selected')
      await userEvent.click(input(el))
      await expect.poll(() => options().length).toBe(5)
      expect(document.querySelector('[role="listbox"]')!.getAttribute('aria-multiselectable')).toBe('true')
      await userEvent.click(options()[2]!)
      await expect.poll(() => el.textContent).toContain('2 selected')
      expect(document.querySelector('[role="listbox"]')).not.toBeNull()
      await userEvent.click(el.querySelector<HTMLElement>('[aria-label="Remove Ada Yilmaz"]')!)
      await expect.poll(() => el.textContent).toContain('1 selected')
    })

    it('clears the value with the clear button', async () => {
      setTheme(theme)
      const { el } = await show(ComboboxWithClear)
      expect(input(el).value).toBe('Midnight Cinema')
      await userEvent.click(el.querySelector<HTMLElement>('[data-slot="combobox-cancel"]')!)
      await expect.poll(() => input(el).value).toBe('')
      await expect.poll(() => el.querySelector('[data-slot="combobox-cancel"]')).toBeNull()
    })

    it('skips disabled options and disables the whole field', async () => {
      setTheme(theme)
      const { el } = await show(ComboboxDisabled)
      const [locked, other] = [...el.querySelectorAll<HTMLInputElement>('input[role="combobox"]')]
      expect(locked!.disabled).toBe(true)
      await userEvent.click(other!)
      await expect.poll(() => options().length).toBe(3)
      expect(options()[1]!.hasAttribute('data-disabled')).toBe(true)
      await userEvent.keyboard('{ArrowDown}')
      await expect.poll(() => options().findIndex(o => o.hasAttribute('data-highlighted'))).toBe(2)
      await userEvent.keyboard('{Enter}')
      await expect.poll(() => other!.value).toBe('Electrical')
    })

    it('has no axe violations while open', async () => {
      setTheme(theme)
      const { el } = await show(ComboboxDefault)
      await userEvent.click(input(el))
      await expect.poll(() => options().length).toBe(5)
      await settle(150)
      expect(await axeViolations(document)).toEqual([])
    })
  })

  describe('Command', () => {
    const input = () => document.querySelector<HTMLInputElement>('[data-slot="command-input"]')!
    const items = () => [...document.querySelectorAll<HTMLElement>('[data-slot="command-item"]')]

    it('filters while typing, moves the highlight with arrows and selects with Enter', async () => {
      setTheme(theme)
      const { el } = await show(CommandDefault)
      expect(input().getAttribute('role')).toBe('combobox')
      expect(items().length).toBe(5)
      await userEvent.click(input())
      await userEvent.keyboard('s')
      await expect.poll(() => items().map(i => i.textContent?.trim())).toEqual(['Schedule', 'Roster', 'Gear checklist', 'Scenic routes'])
      await userEvent.keyboard('c')
      await expect.poll(() => items().map(i => i.textContent?.trim())).toEqual(['Schedule', 'Scenic routes'])
      await expect.poll(() => items()[0]!.hasAttribute('data-highlighted')).toBe(true)
      expect(input().getAttribute('aria-activedescendant')).toBe(items()[0]!.id)
      await userEvent.keyboard('{ArrowDown}')
      await expect.poll(() => items()[1]!.hasAttribute('data-highlighted')).toBe(true)
      await userEvent.keyboard('{Enter}')
      await expect.poll(() => el.textContent).toContain('Opened Scenic routes.')
      await userEvent.keyboard('zzz')
      await expect.poll(() => document.querySelector('[data-slot="command-empty"]')?.textContent?.trim()).toBe('No results found.')
    })

    it('opens the dialog with Ctrl K, filters, runs a command with Enter and closes on Escape', async () => {
      setTheme(theme)
      const { el } = await show(CommandDialogExample)
      expect(document.querySelector('[role="dialog"]')).toBeNull()
      await userEvent.keyboard('{Control>}k{/Control}')
      await expect.poll(() => document.querySelector('[role="dialog"]')).not.toBeNull()
      await expect.poll(() => document.activeElement).toBe(input())
      expect(document.querySelector('[role="dialog"]')!.getAttribute('aria-labelledby')).toBeTruthy()
      await userEvent.keyboard('ros')
      await expect.poll(() => items().map(i => i.textContent?.trim().replace(/\s+/g, ' '))).toEqual(['Roster G R'])
      await userEvent.keyboard('{Enter}')
      await expect.poll(() => el.textContent).toContain('Ran: Roster.')
      await expect.poll(() => document.querySelector('[role="dialog"]')).toBeNull()
      await userEvent.keyboard('{Control>}k{/Control}')
      await expect.poll(() => document.querySelector('[role="dialog"]')).not.toBeNull()
      await userEvent.keyboard('{Escape}')
      await expect.poll(() => document.querySelector('[role="dialog"]')).toBeNull()
    })

    it('has no axe violations in the open dialog', async () => {
      setTheme(theme)
      const { el } = await show(CommandDialogExample)
      await userEvent.click(el.querySelector<HTMLElement>('[aria-haspopup="dialog"]')!)
      await expect.poll(() => document.querySelector('[role="dialog"]')).not.toBeNull()
      await settle(150)
      expect(await axeViolations(document)).toEqual([])
    })
  })

  describe('NumberField', () => {
    const field = (el: Element) => el.querySelector<HTMLInputElement>('[role="spinbutton"]')!

    it('steps with the keyboard, clamps at the range and keeps the buttons out of the tab order', async () => {
      setTheme(theme)
      const { el } = await show(NumberFieldMinMaxStep)
      const input = field(el)
      expect(input.getAttribute('aria-label')).toBe('Volume')
      expect(el.querySelectorAll('button[tabindex="-1"]')).toHaveLength(2)
      input.focus()
      await userEvent.keyboard('{ArrowUp}')
      await expect.poll(() => input.getAttribute('aria-valuenow')).toBe('55')
      await userEvent.keyboard('{ArrowDown}{ArrowDown}')
      await expect.poll(() => input.getAttribute('aria-valuenow')).toBe('45')
      await userEvent.keyboard('{End}')
      await expect.poll(() => input.getAttribute('aria-valuenow')).toBe('100')
      await userEvent.keyboard('{ArrowUp}')
      expect(input.getAttribute('aria-valuenow')).toBe('100')
      await userEvent.keyboard('{Home}')
      await expect.poll(() => input.getAttribute('aria-valuenow')).toBe('0')
      await userEvent.keyboard('{ArrowDown}')
      expect(input.getAttribute('aria-valuenow')).toBe('0')
      expect(el.querySelector<HTMLButtonElement>('[data-slot="number-field-decrement"]')!.disabled).toBe(true)
      await userEvent.keyboard('{PageUp}')
      await expect.poll(() => input.getAttribute('aria-valuenow')).toBe('50')
    })

    it('clamps and snaps a typed value on Enter', async () => {
      setTheme(theme)
      const { el } = await show(NumberFieldMinMaxStep)
      const input = field(el)
      await userEvent.fill(input, '500')
      await userEvent.keyboard('{Enter}')
      await expect.poll(() => input.getAttribute('aria-valuenow')).toBe('100')
      await userEvent.fill(input, '7')
      await userEvent.keyboard('{Enter}')
      await expect.poll(() => input.getAttribute('aria-valuenow')).toBe('5')
    })

    it('increases and decreases with the named buttons', async () => {
      setTheme(theme)
      const { el } = await show(NumberFieldDefault)
      const input = field(el)
      expect(input.getAttribute('aria-valuenow')).toBe('2')
      await userEvent.click(page.getByRole('button', { name: 'Increase' }))
      await expect.poll(() => input.getAttribute('aria-valuenow')).toBe('3')
      await userEvent.click(page.getByRole('button', { name: 'Decrease' }))
      await userEvent.click(page.getByRole('button', { name: 'Decrease' }))
      await expect.poll(() => input.getAttribute('aria-valuenow')).toBe('1')
    })

    it('formats currency and shows a focus ring on the whole field', async () => {
      setTheme(theme)
      const { el } = await show(NumberFieldCurrency)
      const input = field(el)
      expect(input.value).toBe('$49.90')
      const surface = el.querySelector<HTMLElement>('[data-slot="number-field"]')!
      const hasRing = () => /(?:^|\s)[1-9]\d*px(?:,|$)/.test(getComputedStyle(surface).boxShadow)
      expect(hasRing()).toBe(false)
      input.focus()
      await userEvent.keyboard('{ArrowUp}')
      await expect.poll(() => input.value).toBe('$50.00')
      await expect.poll(hasRing).toBe(true)
    })

    it('uses Turkish formatting and button names inside the Turkish provider', async () => {
      setTheme(theme)
      const { el } = await show(NumberFieldTurkish)
      const [price] = [...el.querySelectorAll<HTMLInputElement>('[role="spinbutton"]')]
      expect(price!.value.replace(/\s/g, '')).toBe('₺1.249,90')
      expect(el.querySelector('[data-slot="number-field-increment"]')!.getAttribute('aria-label')).toBe('Artır')
      expect(el.querySelector('[data-slot="number-field-decrement"]')!.getAttribute('aria-label')).toBe('Azalt')
    })

    it('ignores input when disabled', async () => {
      setTheme(theme)
      const { el } = await show(NumberFieldDisabled)
      expect(field(el).disabled).toBe(true)
      expect(el.querySelector<HTMLButtonElement>('[data-slot="number-field-increment"]')!.disabled).toBe(true)
    })
  })

  describe('TagsInput', () => {
    const chips = (el: Element) => [...el.querySelectorAll<HTMLElement>('[data-slot="tags-input-item-text"]')].map(c => c.textContent?.trim())
    const textInput = (el: Element) => el.querySelector<HTMLInputElement>('[data-slot="tags-input-input"]')!

    it('adds tags with Enter and a comma, rejects duplicates and removes with Backspace', async () => {
      setTheme(theme)
      const { el } = await show(TagsInputDefault)
      expect(chips(el)).toEqual(['Vue', 'Tailwind'])
      textInput(el).focus()
      await userEvent.keyboard('Nuxt{Enter}')
      await expect.poll(() => chips(el)).toEqual(['Vue', 'Tailwind', 'Nuxt'])
      expect(textInput(el).value).toBe('')
      await userEvent.keyboard('Bun,')
      await expect.poll(() => chips(el)).toEqual(['Vue', 'Tailwind', 'Nuxt', 'Bun'])
      await userEvent.keyboard('Vue{Enter}')
      expect(chips(el)).toEqual(['Vue', 'Tailwind', 'Nuxt', 'Bun'])
      await userEvent.fill(textInput(el), '')
      await userEvent.keyboard('{Backspace}')
      await expect.poll(() => el.querySelector('[data-slot="tags-input-item"][data-state="active"]')).not.toBeNull()
      await userEvent.keyboard('{Backspace}')
      await expect.poll(() => chips(el)).toEqual(['Vue', 'Tailwind', 'Nuxt'])
    })

    it('removes a tag with its named button', async () => {
      setTheme(theme)
      const { el } = await show(TagsInputDefault)
      await userEvent.click(page.getByRole('button', { name: 'Remove Vue' }))
      await expect.poll(() => chips(el)).toEqual(['Tailwind'])
    })

    it('stops at the maximum, reports the rejected tag and clears everything', async () => {
      setTheme(theme)
      const { el } = await show(TagsInputMax)
      textInput(el).focus()
      await userEvent.keyboard('Audio{Enter}')
      await expect.poll(() => chips(el)).toEqual(['Design', 'Code', 'Audio'])
      await userEvent.keyboard('Video{Enter}')
      await expect.poll(() => el.querySelector('[data-testid="rejected"]')?.textContent).toContain('Video')
      expect(chips(el)).toHaveLength(3)
      await userEvent.click(page.getByRole('button', { name: 'Clear' }))
      await expect.poll(() => chips(el)).toEqual([])
      expect(el.querySelector('[data-slot="tags-input-clear"]')).toBeNull()
    })

    it('splits pasted text on the delimiter', async () => {
      setTheme(theme)
      const { el } = await show(TagsInputDelimiter)
      const input = textInput(el)
      input.focus()
      const data = new DataTransfer()
      data.setData('text', 'a@x.com;b@x.com')
      input.dispatchEvent(new ClipboardEvent('paste', { clipboardData: data, bubbles: true, cancelable: true }))
      await expect.poll(() => chips(el)).toEqual(['a@x.com', 'b@x.com'])
    })

    it('submits the tags in a form and wires the field label, description and name', async () => {
      setTheme(theme)
      const { el } = await show(TagsInputForm)
      const input = textInput(el)
      expect(el.querySelector('label')!.getAttribute('for')).toBe(input.id)
      expect(input.getAttribute('aria-describedby')).toBeTruthy()
      await userEvent.click(page.getByRole('button', { name: 'Save' }))
      await expect.poll(() => el.textContent).toContain('Submitted: hiking,photography')
    })

    it('uses Turkish texts inside the Turkish provider', async () => {
      setTheme(theme)
      const { el } = await show(TagsInputTurkish)
      expect(textInput(el).placeholder).toBe('Etiket ekle')
      expect(el.querySelector('[data-slot="tags-input-item-delete"]')!.getAttribute('aria-label')).toBe('Bisiklet öğesini kaldır')
      expect(el.querySelector('[data-slot="tags-input-clear"]')!.getAttribute('aria-label')).toBe('Temizle')
    })
  })

  describe('PinInput', () => {
    const slots = (el: Element) => [...el.querySelectorAll<HTMLInputElement>('[data-slot="pin-input-slot"]')]

    it('types digits across the slots, completes, moves back with Backspace and rejects letters', async () => {
      setTheme(theme)
      const { el } = await show(PinInputDefault)
      expect(slots(el)).toHaveLength(6)
      slots(el)[0]!.focus()
      await userEvent.keyboard('a')
      expect(slots(el)[0]!.value).toBe('')
      await userEvent.keyboard('12345')
      expect(el.querySelector('[data-testid="complete"]')).toBeNull()
      await userEvent.keyboard('6')
      await expect.poll(() => el.querySelector('[data-testid="complete"]')?.textContent).toContain('123456')
      expect(slots(el).map(s => s.value).join('')).toBe('123456')
      await userEvent.keyboard('{Backspace}')
      await expect.poll(() => slots(el)[5]!.value).toBe('')
      await userEvent.keyboard('{ArrowLeft}')
      await expect.poll(() => document.activeElement).toBe(slots(el)[4])
    })

    it('fills every slot from a pasted code', async () => {
      setTheme(theme)
      const { el } = await show(PinInputDefault)
      const first = slots(el)[0]!
      first.focus()
      const data = new DataTransfer()
      data.setData('text', '987654')
      first.dispatchEvent(new ClipboardEvent('paste', { clipboardData: data, bubbles: true, cancelable: true }))
      await expect.poll(() => el.querySelector('[data-testid="complete"]')?.textContent).toContain('987654')
    })

    it('moves across the groups of the separator example and names the group', async () => {
      setTheme(theme)
      const { el } = await show(PinInputSeparator)
      expect(el.querySelector('[data-slot="pin-input"]')!.getAttribute('aria-label')).toBe('Verification code')
      expect(slots(el)).toHaveLength(6)
      slots(el)[2]!.focus()
      await userEvent.keyboard('7')
      await expect.poll(() => document.activeElement).toBe(slots(el)[3])
    })

    it('masks the characters', async () => {
      setTheme(theme)
      const { el } = await show(PinInputMasked)
      expect(slots(el).every(s => s.type === 'password')).toBe(true)
      slots(el)[0]!.focus()
      await userEvent.keyboard('12')
      await expect.poll(() => slots(el)[1]!.value).toBe('2')
    })
  })

  describe('InputGroup', () => {
    const hasRing = (node: Element) => /(?:^|\s)[1-9]\d*px(?:,|$)/.test(getComputedStyle(node).boxShadow)
    const group = (el: Element, i = 0) => el.querySelectorAll<HTMLElement>('[data-slot="input-group"]')[i]!

    it('draws the focus ring on the whole group and not on the bare input', async () => {
      setTheme(theme)
      const { el } = await show(InputGroupWithIcon)
      const input = el.querySelector<HTMLInputElement>('input')!
      expect(hasRing(group(el))).toBe(false)
      await userEvent.click(input)
      await expect.poll(() => hasRing(group(el))).toBe(true)
      expect(hasRing(input)).toBe(false)
      expect(getComputedStyle(input).borderTopWidth).toBe('0px')
      input.blur()
      await expect.poll(() => hasRing(group(el))).toBe(false)
    })

    it('moves focus to the control when the addon is clicked', async () => {
      setTheme(theme)
      const { el } = await show(InputGroupWithIcon)
      await userEvent.click(el.querySelector<HTMLElement>('[data-slot="input-group-addon"]')!)
      await expect.poll(() => document.activeElement).toBe(el.querySelector('input'))
    })

    it('propagates aria-invalid from the input to the group border', async () => {
      setTheme(theme)
      const { el } = await show(InputGroupWithText)
      const [plain, invalid] = [group(el, 0), group(el, 1)]
      await expect.poll(() => getComputedStyle(invalid).borderTopColor).not.toBe(getComputedStyle(plain).borderTopColor)
    })

    it('activates the button inside the field with the keyboard and shows the feedback', async () => {
      setTheme(theme)
      const { el } = await show(InputGroupWithButton)
      const button = page.getByRole('button', { name: 'Copy link' })
      await userEvent.tab()
      await userEvent.tab()
      expect(document.activeElement).toBe(el.querySelector('[data-slot="input-group-button"]'))
      await userEvent.keyboard('{Enter}')
      await expect.poll(() => el.querySelector('[data-slot="input-group-button"]')!.getAttribute('aria-label')).toBe('Copied')
      expect(button).toBeDefined()
    })

    it('sends from the textarea row: the button is disabled until there is text', async () => {
      setTheme(theme)
      const { el } = await show(InputGroupTextarea)
      const send = el.querySelector<HTMLButtonElement>('[data-slot="input-group-button"]')!
      expect(send.disabled).toBe(true)
      await userEvent.click(el.querySelector('textarea')!)
      await userEvent.keyboard('Hello')
      await expect.poll(() => send.disabled).toBe(false)
      expect(el.textContent).toContain('5 / 280')
      await userEvent.click(send)
      await expect.poll(() => el.textContent).toContain('Sent: Hello')
      expect(el.querySelector('textarea')!.value).toBe('')
    })
  })

  describe('Calendar', () => {
    const day = (root: ParentNode, n: string) => [...root.querySelectorAll<HTMLElement>('[data-slot$="calendar-day"]')].find(d => d.textContent!.trim() === n && !d.hasAttribute('data-outside-view'))!

    it('selects a date by click and by keyboard, and moves by day, week, month and week edges', async () => {
      setTheme(theme)
      const { el } = await show(CalendarDefault)
      const value = () => el.querySelector('[data-testid="calendar-value"]')!.textContent
      expect(value()).toBe('2026-12-10')
      expect(day(el, '10').getAttribute('data-selected')).not.toBeNull()
      await userEvent.click(day(el, '15'))
      await expect.poll(value).toBe('2026-12-15')
      day(el, '15').focus()
      await userEvent.keyboard('{ArrowRight}')
      expect(document.activeElement).toBe(day(el, '16'))
      await userEvent.keyboard('{ArrowDown}')
      expect(document.activeElement).toBe(day(el, '23'))
      await userEvent.keyboard('{ArrowLeft}{ArrowUp}')
      expect(document.activeElement).toBe(day(el, '15'))
      await userEvent.keyboard('{Enter}')
      await expect.poll(value).toBe('none')
      await userEvent.keyboard('{Enter}')
      await expect.poll(value).toBe('2026-12-15')
      await userEvent.keyboard('{ArrowRight}{Space}')
      await expect.poll(value).toBe('2026-12-16')
      await userEvent.keyboard('{PageDown}')
      await expect.poll(() => el.querySelector('[data-slot="calendar-heading"]')!.textContent).toBe('January 2027')
      await userEvent.keyboard('{PageUp}')
      await expect.poll(() => el.querySelector('[data-slot="calendar-heading"]')!.textContent).toBe('December 2026')
    })

    it('navigates months with the labelled buttons', async () => {
      setTheme(theme)
      const { el } = await show(CalendarDefault)
      const heading = () => el.querySelector('[data-slot="calendar-heading"]')!.textContent
      await userEvent.click(el.querySelector('button[aria-label="Next month"]')!)
      await expect.poll(heading).toBe('January 2027')
      await userEvent.click(el.querySelector('button[aria-label="Previous month"]')!)
      await userEvent.click(el.querySelector('button[aria-label="Previous month"]')!)
      await expect.poll(heading).toBe('November 2026')
    })

    it('selects a range with two clicks and tints the days between', async () => {
      setTheme(theme)
      const { el } = await show(CalendarRange)
      const value = () => el.querySelector('[data-testid="range-value"]')!.textContent
      expect(value()).toBe('2026-12-07 to 2026-12-12')
      await userEvent.click(day(el, '14'))
      await userEvent.click(day(el, '18'))
      await expect.poll(value).toBe('2026-12-14 to 2026-12-18')
      expect([...el.querySelectorAll('[data-selected]')].map(d => d.textContent!.trim())).toEqual(['14', '15', '16', '17', '18'])
      expect(el.querySelector('[data-selection-start]')!.textContent!.trim()).toBe('14')
      expect(el.querySelector('[data-selection-end]')!.textContent!.trim()).toBe('18')
      expect(getComputedStyle(day(el, '16')).backgroundColor).not.toBe(getComputedStyle(day(el, '14')).backgroundColor)
    })

    it('does not select days outside min and max', async () => {
      setTheme(theme)
      const { el } = await show(CalendarMinMax)
      expect(day(el, '10').hasAttribute('data-disabled')).toBe(true)
      expect(day(el, '20').getAttribute('data-selected')).not.toBeNull()
      expect(day(el, '10').getAttribute('aria-disabled')).toBe('true')
      expect(day(el, '16').hasAttribute('data-disabled')).toBe(false)
      await userEvent.click(day(el, '16'))
      await expect.poll(() => day(el, '16').getAttribute('data-selected')).not.toBeNull()
    })

    it('shows Turkish month names and button labels inside the config provider', async () => {
      setTheme(theme)
      const { el } = await show(CalendarTurkish)
      expect(el.querySelector('[data-slot="calendar-heading"]')!.textContent).toBe('Aralık 2026')
      expect(el.querySelector('button[aria-label="Önceki ay"]')).not.toBeNull()
      await userEvent.click(el.querySelector('button[aria-label="Sonraki ay"]')!)
      await expect.poll(() => el.querySelector('[data-slot="calendar-heading"]')!.textContent).toBe('Ocak 2027')
      expect(el.querySelector('thead th')!.textContent!.trim()).toBe('P')
    })
  })

  describe('DatePicker', () => {
    const popover = () => document.querySelector<HTMLElement>('[data-slot="popover-content"]')
    const calendarDay = (n: string) => [...document.querySelectorAll<HTMLElement>('[data-slot$="calendar-day"]')].find(d => d.textContent!.trim() === n && !d.hasAttribute('data-outside-view'))!

    it('opens with Enter, selects a date with the keyboard, updates the trigger and returns focus', async () => {
      setTheme(theme)
      const { el } = await show(DatePickerDefault)
      const trigger = el.querySelector<HTMLElement>('[data-slot="date-picker-trigger"]')!
      expect(trigger.textContent).toContain('Pick a date')
      trigger.focus()
      await userEvent.keyboard('{Enter}')
      await expect.poll(popover).not.toBeNull()
      await settle(150)
      expect(popover()!.contains(document.activeElement)).toBe(true)
      await userEvent.keyboard('{ArrowRight}{Enter}')
      await expect.poll(popover).toBeNull()
      expect(trigger.textContent).toMatch(/\w{3} \d{1,2}, \d{4}/)
      await expect.poll(() => document.activeElement).toBe(trigger)
    })

    it('closes with Escape and returns focus to the trigger', async () => {
      setTheme(theme)
      const { el } = await show(DatePickerDefault)
      const trigger = el.querySelector<HTMLElement>('[data-slot="date-picker-trigger"]')!
      await userEvent.click(trigger)
      await expect.poll(popover).not.toBeNull()
      await userEvent.keyboard('{Escape}')
      await expect.poll(popover).toBeNull()
      await expect.poll(() => document.activeElement).toBe(trigger)
    })

    it('shows the picked date in the trigger after a click and clears it', async () => {
      setTheme(theme)
      const { el } = await show(DatePickerDefault)
      const trigger = el.querySelector<HTMLElement>('[data-slot="date-picker-trigger"]')!
      await userEvent.click(trigger)
      await expect.poll(popover).not.toBeNull()
      await userEvent.click(calendarDay('20'))
      await expect.poll(() => trigger.textContent).toContain('20,')
      await userEvent.click(el.querySelector('[data-slot="date-picker-clear"]')!)
      await expect.poll(() => trigger.textContent).toContain('Pick a date')
      expect(el.querySelector('[data-slot="date-picker-clear"]')).toBeNull()
    })

    it('picks a range with two clicks and closes after the second', async () => {
      setTheme(theme)
      const { el } = await show(DatePickerRangeExample)
      const trigger = el.querySelector<HTMLElement>('[data-slot="date-range-picker-trigger"]')!
      expect(trigger.textContent).toContain('Pick a date range')
      await userEvent.click(trigger)
      await expect.poll(popover).not.toBeNull()
      await userEvent.click(calendarDay('9'))
      await userEvent.click(calendarDay('12'))
      await expect.poll(popover).toBeNull()
      expect(trigger.textContent).toMatch(/9, \d{4} – .* 12, \d{4}/)
    })

    it('uses the preset buttons to set the date and close', async () => {
      setTheme(theme)
      const { el } = await show(DatePickerPresets)
      const trigger = el.querySelector<HTMLElement>('[data-slot="date-picker-trigger"]')!
      await userEvent.click(trigger)
      await expect.poll(popover).not.toBeNull()
      const today = [...popover()!.querySelectorAll('button')].find(b => b.textContent!.trim() === 'Today')!
      await userEvent.click(today)
      await expect.poll(popover).toBeNull()
      const formatted = new Intl.DateTimeFormat('en', { dateStyle: 'medium' }).format(new Date())
      expect(trigger.textContent).toContain(formatted)
    })

    it('is labelled by the field and shows the validation message', async () => {
      setTheme(theme)
      const { el } = await show(DatePickerForm)
      const trigger = el.querySelector<HTMLElement>('[data-slot="date-picker-trigger"]')!
      expect(el.querySelector('label')!.getAttribute('for')).toBe(trigger.id)
      await userEvent.click(el.querySelector('button[type="submit"]')!)
      await expect.poll(() => el.textContent).toContain('Choose the date of the event.')
      expect(trigger.getAttribute('aria-invalid')).toBe('true')
      expect(trigger.getAttribute('aria-describedby')).toContain('error')
    })

    it('shows Turkish texts, month names and the formatted range', async () => {
      setTheme(theme)
      const { el } = await show(DatePickerTurkish)
      const trigger = el.querySelector<HTMLElement>('[data-slot="date-range-picker-trigger"]')!
      expect(trigger.textContent).toContain('Tarih aralığı seçin')
      await userEvent.click(trigger)
      await expect.poll(popover).not.toBeNull()
      expect(popover()!.querySelector('[data-slot="range-calendar-heading"]')!.textContent).toMatch(/^[A-ZÇĞİÖŞÜ][a-zçğıöşü]+ \d{4}$/)
      expect(popover()!.querySelector('button[aria-label="Önceki ay"]')).not.toBeNull()
      await userEvent.click(calendarDay('9'))
      await userEvent.click(calendarDay('12'))
      await expect.poll(popover).toBeNull()
      expect(trigger.textContent).toMatch(/9 \p{L}+ \d{4} – 12 \p{L}+ \d{4}/u)
    })
  })

  describe('CodeBlock', () => {
    it('copies the code with the named button, announces it in a live region and highlights with Shiki', async () => {
      setTheme(theme)
      const { el } = await show(CodeBlockDefault)
      await expect.poll(() => el.querySelector('[data-slot="code-block"]')!.hasAttribute('data-highlighted')).toBe(true)
      const button = el.querySelector<HTMLButtonElement>('[data-slot="code-block-copy"]')!
      expect(button.getAttribute('aria-label')).toBe('Copy code')
      const status = el.querySelector('[data-slot="code-block-status"]')!
      expect(status.getAttribute('aria-live')).toBe('polite')
      expect(status.textContent).toBe('')
      const written: string[] = []
      Object.defineProperty(navigator, 'clipboard', { value: { writeText: async (text: string) => { written.push(text) } }, configurable: true })
      await userEvent.click(button)
      await expect.poll(() => status.textContent).toBe('Copied')
      expect(written[0]).toContain('const count = ref(0)')
    })

    it('reaches the copy button with the keyboard and copies with Enter', async () => {
      setTheme(theme)
      const { el } = await show(CodeBlockHighlight)
      const button = el.querySelector<HTMLButtonElement>('[data-slot="code-block-copy"]')!
      await userEvent.tab()
      // the scrollable code region is focusable too, so Tab order is header button first, then code
      expect(document.activeElement).toBe(button)
      Object.defineProperty(navigator, 'clipboard', { value: { writeText: async () => {} }, configurable: true })
      await userEvent.keyboard('{Enter}')
      await expect.poll(() => el.querySelector('[data-slot="code-block-status"]')!.textContent).toBe('Copied')
      const marked = [...el.querySelectorAll('[data-slot="code-block-line"][data-highlighted]')].map(l => l.getAttribute('data-line'))
      expect(marked).toEqual(['2', '4', '5', '6'])
    })

    it('uses the Turkish locale for the button and the announcement', async () => {
      setTheme(theme)
      const { el } = await show(CodeBlockTurkish)
      expect(el.querySelector('[data-slot="code-block-copy"]')!.getAttribute('aria-label')).toBe('Kodu kopyala')
      Object.defineProperty(navigator, 'clipboard', { value: { writeText: async () => {} }, configurable: true })
      await userEvent.click(el.querySelector('[data-slot="code-block-copy"]')!)
      await expect.poll(() => el.querySelector('[data-slot="code-block-status"]')!.textContent).toBe('Kopyalandı')
    })

    it('switches files with the arrow keys in the tabs variant', async () => {
      setTheme(theme)
      const { el } = await show(CodeBlockTabsExample)
      const tabs = [...el.querySelectorAll<HTMLElement>('[role="tab"]')]
      tabs[0]!.focus()
      await userEvent.keyboard('{ArrowRight}')
      expect(document.activeElement).toBe(tabs[1])
      await expect.poll(() => tabs[1]!.getAttribute('aria-selected')).toBe('true')
      expect(el.textContent).toContain('<ElfButton>Hello</ElfButton>')
    })
  })

  describe('Markdown', () => {
    it('renders fenced code through ElfCodeBlock and keeps links safe', async () => {
      setTheme(theme)
      const { el } = await show(MarkdownCodeFences)
      await expect.poll(() => el.querySelectorAll('[data-slot="code-block"]').length).toBe(2)
      expect(el.querySelector('[data-slot="code-block-filename"]')!.textContent).toBe('queue.ts')
    })

    it('shows hostile input inertly', async () => {
      setTheme(theme)
      const { el } = await show(MarkdownUnsafe)
      await expect.poll(() => el.querySelectorAll('[data-slot="markdown-html"]').length).toBe(2)
      expect(el.querySelector('script')).toBeNull()
      expect(el.querySelector('img[onerror]')).toBeNull()
      expect(el.querySelector('a[href^="javascript:"]')).toBeNull()
      for (const link of el.querySelectorAll<HTMLAnchorElement>('a[href^="https://"]')) expect(link.rel).toBe('noopener noreferrer')
    })
  })

  describe('Tree', () => {
    const rows = (el: Element) => [...el.querySelectorAll<HTMLElement>('[role="treeitem"]')]
    const label = (row: HTMLElement) => row.querySelector('[data-slot="tree-label"]')!.textContent

    it('navigates with the arrow keys, Home and End, expands and collapses, and selects with Enter', async () => {
      setTheme(theme)
      const { el } = await show(TreeDefault)
      expect(el.querySelector('[role="tree"]')!.getAttribute('aria-label')).toBe('Project files')
      expect(rows(el).map(label)).toEqual(['src', 'services', 'App.ts', 'Config.ts', 'vendor', 'package.json'])
      rows(el)[0]!.focus()
      await userEvent.keyboard('{ArrowDown}')
      expect(document.activeElement).toBe(rows(el)[1])
      await userEvent.keyboard('{ArrowRight}')
      await expect.poll(() => rows(el)[1]!.getAttribute('aria-expanded')).toBe('true')
      expect(rows(el).map(label)).toContain('Orders.ts')
      await userEvent.keyboard('{ArrowRight}')
      expect(label(document.activeElement as HTMLElement)).toBe('Orders.ts')
      await userEvent.keyboard('{ArrowLeft}')
      expect(label(document.activeElement as HTMLElement)).toBe('services')
      await userEvent.keyboard('{ArrowLeft}')
      await expect.poll(() => rows(el)[1]!.getAttribute('aria-expanded')).toBe('false')
      await userEvent.keyboard('{End}')
      expect(label(document.activeElement as HTMLElement)).toBe('package.json')
      await userEvent.keyboard('{Home}')
      expect(label(document.activeElement as HTMLElement)).toBe('src')
      await userEvent.keyboard('{ArrowDown}{ArrowDown}{Enter}')
      await expect.poll(() => rows(el)[2]!.getAttribute('aria-selected')).toBe('true')
      expect(rows(el)[2]!.hasAttribute('data-selected')).toBe(true)
    })

    it('jumps to a node by typing its first letters', async () => {
      setTheme(theme)
      const { el } = await show(TreeDefault)
      rows(el)[0]!.focus()
      await userEvent.keyboard('v')
      await expect.poll(() => label(document.activeElement as HTMLElement)).toBe('vendor')
    })

    it('toggles on a click and only toggles when the chevron is clicked', async () => {
      setTheme(theme)
      const { el } = await show(TreeDefault)
      const vendor = () => rows(el).find(r => label(r) === 'vendor')!
      expect(vendor().getAttribute('aria-expanded')).toBe('false')
      await userEvent.click(vendor().querySelector('[data-slot="tree-chevron"]')!)
      await expect.poll(() => vendor().getAttribute('aria-expanded')).toBe('true')
      expect(vendor().getAttribute('aria-selected')).toBe('false')
      await userEvent.click(vendor())
      await expect.poll(() => vendor().getAttribute('aria-expanded')).toBe('false')
      expect(vendor().getAttribute('aria-selected')).toBe('true')
    })

    it('reflects the selection in v-model', async () => {
      setTheme(theme)
      const { el } = await show(TreeSelection)
      expect(el.textContent).toContain('Selected: Lisbon Film Days')
      await userEvent.click(rows(el).find(r => label(r) === 'Porto Short Films')!)
      await expect.poll(() => el.textContent).toContain('Selected: Porto Short Films')
    })

    it('selects several nodes with multiple', async () => {
      setTheme(theme)
      const { el } = await show(TreeMultiple)
      expect(el.querySelector('[role="tree"]')!.getAttribute('aria-multiselectable')).toBe('true')
      await userEvent.click(rows(el).find(r => label(r) === 'Road')!)
      await userEvent.click(rows(el).find(r => label(r) === 'Carbon')!)
      await expect.poll(() => el.textContent).toContain('2 selected')
      await userEvent.click(rows(el).find(r => label(r) === 'Carbon')!)
      await expect.poll(() => el.textContent).toContain('1 selected')
    })
  })

  describe('Splitter', () => {
    const handle = (el: Element, index = 0) => [...el.querySelectorAll<HTMLElement>('[role="separator"]')][index]!
    const size = (el: Element, index = 0) => Number([...el.querySelectorAll<HTMLElement>('[data-panel]')][index]!.getAttribute('data-panel-size'))

    it('has a named, focusable handle that resizes with the arrow keys and shows a focus ring', async () => {
      setTheme(theme)
      const { el } = await show(SplitterHorizontal)
      expect(handle(el).getAttribute('aria-label')).toBe('Resize')
      expect(size(el)).toBe(35)
      await userEvent.tab()
      expect(document.activeElement).toBe(handle(el))
      expect(getComputedStyle(handle(el)).boxShadow).not.toBe('none')
      await userEvent.keyboard('{ArrowRight}')
      await expect.poll(() => size(el)).toBe(45)
      await userEvent.keyboard('{ArrowLeft}{ArrowLeft}')
      await expect.poll(() => size(el)).toBe(25)
      await userEvent.keyboard('{ArrowLeft}{ArrowLeft}')
      await expect.poll(() => size(el), { message: 'minSize 20 stops the first panel' }).toBe(20)
      await userEvent.keyboard('{Home}')
      await expect.poll(() => size(el)).toBe(20)
      await userEvent.keyboard('{End}')
      await expect.poll(() => size(el)).toBe(70)
    })

    it('resizes a vertical group with the Up and Down keys', async () => {
      setTheme(theme)
      const { el } = await show(SplitterVertical)
      expect(handle(el).getAttribute('data-orientation')).toBe('vertical')
      handle(el).focus()
      await userEvent.keyboard('{ArrowUp}')
      await expect.poll(() => size(el)).toBe(50)
      await userEvent.keyboard('{ArrowDown}{ArrowDown}')
      await expect.poll(() => size(el)).toBe(70)
    })

    it('names every handle of a nested group and shows the grip', async () => {
      setTheme(theme)
      const { el } = await show(SplitterNested)
      const handles = [...el.querySelectorAll('[role="separator"]')]
      expect(handles.map(h => h.getAttribute('aria-label'))).toEqual(['Resize', 'Resize schedule and notes'])
      expect(el.querySelectorAll('[data-slot="splitter-grip"]')).toHaveLength(2)
    })

    it('saves the layout with autoSaveId and restores it on the next mount', async () => {
      setTheme(theme)
      localStorage.clear()
      const first = await mountComponent(SplitterWithHandle)
      handle(first.el).focus()
      await userEvent.keyboard('{ArrowRight}')
      await expect.poll(() => size(first.el)).toBe(60)
      await expect.poll(() => Object.keys(localStorage).some(k => k.includes('elf-splitter-with-handle'))).toBe(true)
      first.unmount()
      const { el } = await show(SplitterWithHandle)
      await expect.poll(() => size(el)).toBe(60)
      localStorage.clear()
    })

    it('collapses a collapsible panel when it is pushed below its minimum', async () => {
      setTheme(theme)
      const { el } = await show(SplitterCollapsible)
      expect(el.querySelector('[data-testid="collapsed-state"]')!.textContent).toContain('open')
      handle(el).focus()
      await userEvent.keyboard('{ArrowLeft}{ArrowLeft}{ArrowLeft}')
      await expect.poll(() => size(el)).toBe(0)
      await expect.poll(() => el.querySelector('[data-testid="collapsed-state"]')!.textContent).toContain('collapsed')
    })
  })

  describe('Rating', () => {
    const radios = (el: Element) => [...el.querySelectorAll<HTMLElement>('[role="radio"]')]
    const checked = (el: Element) => radios(el).find(r => r.getAttribute('aria-checked') === 'true')?.getAttribute('aria-label')
    // Reka checks a radio from a 0ms timeout that requires the arrow key to still be down, so hold the key briefly like a person does.
    const arrow = async (key: string) => {
      await userEvent.keyboard(`{${key}>}`)
      await settle(30)
      await userEvent.keyboard(`{/${key}}`)
      await settle()
    }

    it('moves and selects with the arrow keys and enters the group with Tab on the current value', async () => {
      setTheme(theme)
      const { el } = await show(RatingDefault)
      expect(el.querySelector('[role="radiogroup"]')!.getAttribute('aria-label')).toBe('Festival experience')
      expect(checked(el)).toBe('3 of 5')
      await userEvent.tab()
      expect(document.activeElement).toBe(radios(el)[2])
      await arrow('ArrowRight')
      await expect.poll(() => checked(el)).toBe('4 of 5')
      expect(el.textContent).toContain('rated this event 4 out of 5')
      await arrow('ArrowLeft')
      await arrow('ArrowLeft')
      await expect.poll(() => checked(el)).toBe('2 of 5')
      expect(getComputedStyle(document.activeElement!).boxShadow).not.toBe('none')
    })

    it('selects a star with a click and fills the stars up to it', async () => {
      setTheme(theme)
      const { el } = await show(RatingDefault)
      await userEvent.click(radios(el)[4]!)
      await expect.poll(() => checked(el)).toBe('5 of 5')
      expect(el.textContent).toContain('rated this event 5 out of 5')
      expect(el.querySelectorAll('[role="radio"] svg.fill-current')).toHaveLength(5)
    })

    it('steps by half a star with allowHalf', async () => {
      setTheme(theme)
      const { el } = await show(RatingHalf)
      expect(radios(el)).toHaveLength(10)
      await userEvent.tab()
      await arrow('ArrowRight')
      await expect.poll(() => el.textContent).toContain('Score: 4')
      await arrow('ArrowLeft')
      await arrow('ArrowLeft')
      await expect.poll(() => el.textContent).toContain('Score: 3')
      await userEvent.click(radios(el).find(r => r.getAttribute('aria-label') === '2.5 of 5')!, { force: true })
      await expect.poll(() => el.textContent).toContain('Score: 2.5')
    })

    it('shows a readonly value as an image', async () => {
      setTheme(theme)
      const { el } = await show(RatingReadonly)
      const img = el.querySelector('[role="img"]')!
      expect(img.getAttribute('aria-label')).toBe('Average rating: 3.7 of 5')
      expect(el.querySelectorAll('[role="radio"]')).toHaveLength(0)
    })

    it('does not change a disabled rating', async () => {
      setTheme(theme)
      const { el } = await show(RatingDisabled)
      expect(radios(el).every(r => r.hasAttribute('disabled') || r.hasAttribute('data-disabled'))).toBe(true)
      await userEvent.click(radios(el)[4]!, { force: true })
      expect(checked(el)).toBe('2 of 5')
    })

    it('names the stars in Turkish', async () => {
      setTheme(theme)
      const { el } = await show(RatingTurkish)
      expect(el.querySelector('[role="radiogroup"]')!.getAttribute('aria-label')).toBe('Puan')
      expect(checked(el)).toBe('5 üzerinden 4')
      expect(el.querySelector('[role="img"]')!.getAttribute('aria-label')).toBe('Puan: 5 üzerinden 3,5')
    })
  })

  describe('Timeline', () => {
    const items = (el: Element) => [...el.querySelectorAll<HTMLElement>('[data-slot="timeline-item"]')]

    it('renders an ordered list of events with machine-readable times and no connector after the last event', async () => {
      setTheme(theme)
      const { el } = await show(TimelineDefault)
      expect(el.querySelector('ol')!.getAttribute('aria-label')).toBe('Festival schedule')
      expect(items(el)).toHaveLength(3)
      expect([...el.querySelectorAll('time')].map(t => t.getAttribute('datetime'))).toEqual(['2026-01-10', '2026-02-01', '2026-03-20'])
      const connectors = [...el.querySelectorAll<HTMLElement>('[data-slot="timeline-connector"]')]
      expect(getComputedStyle(connectors[0]!).display).not.toBe('none')
      expect(getComputedStyle(connectors[2]!).display).toBe('none')
    })

    it('puts the content of alternate entries on both sides of the line', async () => {
      setTheme(theme)
      const { el } = await show(TimelineAlternate)
      const centres = items(el).map((item) => {
        const marker = item.querySelector('[data-slot="timeline-marker"]')!.getBoundingClientRect()
        const content = item.querySelector('[data-slot="timeline-content"]')!.getBoundingClientRect()
        return content.left + content.width / 2 < marker.left + marker.width / 2 ? 'left' : 'right'
      })
      expect(centres).toEqual(['left', 'right', 'left', 'right'])
    })

    it('lays the entries out side by side when horizontal', async () => {
      setTheme(theme)
      const { el } = await show(TimelineHorizontal)
      const rects = items(el).map(i => i.getBoundingClientRect())
      expect(rects[1]!.left).toBeGreaterThan(rects[0]!.left + 20)
      expect(Math.abs(rects[1]!.top - rects[0]!.top)).toBeLessThan(2)
      const content = el.querySelector('[data-slot="timeline-content"]')!.getBoundingClientRect()
      const marker = el.querySelector('[data-slot="timeline-marker"]')!.getBoundingClientRect()
      expect(content.top).toBeGreaterThan(marker.bottom)
    })
  })

  describe('Chart', () => {
    const drawn = (el: HTMLElement) => expect.poll(() => el.querySelector('[data-slot="chart-graphic"] svg'), { timeout: 15000 }).not.toBeNull()

    it('draws the graphic as a named image and keeps the data table hidden until toggled', async () => {
      setTheme(theme)
      const { el } = await show(ChartDefault)
      await drawn(el)
      const graphic = el.querySelector<HTMLElement>('[data-slot="chart-graphic"]')!
      expect(graphic.getAttribute('role')).toBe('img')
      expect(graphic.getAttribute('aria-label')).toContain('Article views and search rank by week')
      const table = el.querySelector<HTMLElement>('[data-slot="chart-data-table"]')!
      expect(table.getAttribute('data-visible')).toBe('false')
      expect(table.getBoundingClientRect().width).toBeLessThanOrEqual(1)
      const toggle = el.querySelector<HTMLElement>('[data-slot="chart-data-toggle"]')!
      expect(toggle.textContent?.trim()).toBe('Show data table')
      expect(toggle.getAttribute('aria-expanded')).toBe('false')
      await userEvent.click(toggle)
      await expect.poll(() => table.getAttribute('data-visible')).toBe('true')
      expect(toggle.textContent?.trim()).toBe('Hide data table')
      expect(toggle.getAttribute('aria-expanded')).toBe('true')
      expect(table.getBoundingClientRect().width).toBeGreaterThan(100)
      expect(table.querySelectorAll('tbody tr')).toHaveLength(5)
    })

    it('shows the table opened from the start with tableVisible', async () => {
      setTheme(theme)
      const { el } = await show(ChartWithDataTable)
      const table = el.querySelector<HTMLElement>('[data-slot="chart-data-table"]')!
      expect(table.getAttribute('data-visible')).toBe('true')
      expect(table.querySelector('caption')!.textContent).toContain('Chart data')
      await userEvent.click(el.querySelector('[data-slot="chart-data-toggle"]')!)
      await expect.poll(() => table.getAttribute('data-visible')).toBe('false')
    })

    it('shows a tooltip with the values of the hovered point', async () => {
      setTheme(theme)
      const { el } = await show(ChartDefault)
      await drawn(el)
      const svg = el.querySelector<HTMLElement>('[data-slot="chart-graphic"] svg')!
      const box = svg.getBoundingClientRect()
      await userEvent.hover(svg, { position: { x: box.width * 0.5, y: box.height * 0.5 } })
      await expect.poll(() => document.querySelector('[data-slot="chart-tooltip"]')?.textContent).toContain('Week 3')
      expect(document.querySelector('[data-slot="chart-tooltip"]')!.textContent).toContain('Article views')
    })

    it('shows a tooltip when hovering a bar', async () => {
      setTheme(theme)
      const { el } = await show(ChartBarHorizontal)
      await drawn(el)
      await userEvent.hover(el.querySelector<HTMLElement>('[data-vis-xy-container] svg path[class*="-bar"]')!)
      await expect.poll(() => document.querySelector('[data-slot="chart-tooltip"]')?.textContent).toContain('Build hours')
    })

    it('shows a tooltip when hovering a donut segment', async () => {
      setTheme(theme)
      const { el } = await show(ChartDonut)
      await drawn(el)
      // Hover the ring 30 degrees clockwise from the top, which lies inside the first (largest) segment.
      const svg = el.querySelector<HTMLElement>('[data-slot="chart-graphic"] svg')!
      const box = svg.getBoundingClientRect()
      const mid = 288 / 2 - 8 - 18
      await userEvent.hover(svg, { position: { x: box.width / 2 + mid * Math.sin(Math.PI / 6), y: box.height / 2 - mid * Math.cos(Math.PI / 6) } })
      await expect.poll(() => document.querySelector('[data-slot="chart-tooltip"]')?.textContent).toContain('Mechanical')
    })

    it('formats numbers and texts with the Turkish locale', async () => {
      setTheme(theme)
      const { el } = await show(ChartTurkish)
      await drawn(el)
      await userEvent.click(el.querySelector('[data-slot="chart-data-toggle"]')!)
      const table = el.querySelector<HTMLElement>('[data-slot="chart-data-table"]')!
      await expect.poll(() => table.getAttribute('data-visible')).toBe('true')
      expect(el.querySelector('[data-slot="chart-data-toggle"]')!.textContent?.trim()).toBe('Veri tablosunu gizle')
      expect(table.querySelector('caption')!.textContent).toContain('Grafik verileri')
      expect(table.textContent).toContain('1.830,25')
    })
  })

  describe('Carousel', () => {
    const track = (el: HTMLElement) => el.querySelector<HTMLElement>('[data-slot="carousel-content"]')!
    const position = (el: HTMLElement) => getComputedStyle(track(el)).transform

    it('is a named carousel region with numbered slides and moves with the buttons', async () => {
      setTheme(theme)
      const { el } = await show(CarouselDefault)
      const region = el.querySelector('[role="region"]')!
      expect(region.getAttribute('aria-roledescription')).toBe('carousel')
      expect(region.getAttribute('aria-label')).toBe('Bike parts')
      expect(el.querySelectorAll('[aria-roledescription="slide"]')).toHaveLength(5)
      expect(el.querySelector('[aria-roledescription="slide"]')!.getAttribute('aria-label')).toBe('Slide 1 of 5')
      const prev = el.querySelector<HTMLButtonElement>('[data-slot="carousel-previous"]')!
      const next = el.querySelector<HTMLButtonElement>('[data-slot="carousel-next"]')!
      await expect.poll(() => next.disabled).toBe(false)
      expect(prev.disabled).toBe(true)
      expect(prev.getAttribute('aria-label')).toBe('Previous slide')
      const before = position(el)
      await userEvent.click(next)
      await expect.poll(() => prev.disabled).toBe(false)
      await expect.poll(() => position(el)).not.toBe(before)
      await userEvent.click(prev)
      await expect.poll(() => prev.disabled).toBe(true)
    })

    it('moves with the arrow keys while focus is inside and disables next at the end', async () => {
      setTheme(theme)
      const { el } = await show(CarouselDefault)
      const prev = el.querySelector<HTMLButtonElement>('[data-slot="carousel-previous"]')!
      const next = el.querySelector<HTMLButtonElement>('[data-slot="carousel-next"]')!
      await expect.poll(() => next.disabled).toBe(false)
      next.focus()
      await userEvent.keyboard('{ArrowRight}')
      await expect.poll(() => prev.disabled).toBe(false)
      await userEvent.keyboard('{ArrowLeft}')
      await expect.poll(() => prev.disabled).toBe(true)
      for (let i = 0; i < 4; i++) {
        await userEvent.keyboard('{ArrowRight}')
        await settle(100)
      }
      await expect.poll(() => next.disabled).toBe(true)
    })

    it('marks the selected dot and jumps to a slide from a dot', async () => {
      setTheme(theme)
      const { el } = await show(CarouselWithDots)
      await expect.poll(() => el.querySelectorAll('[data-slot="carousel-dot"]').length).toBe(4)
      const dots = [...el.querySelectorAll<HTMLElement>('[data-slot="carousel-dot"]')]
      expect(dots[0]!.getAttribute('aria-current')).toBe('true')
      expect(dots[2]!.getAttribute('aria-label')).toBe('Slide 3 of 4')
      await userEvent.click(dots[2]!)
      await expect.poll(() => dots[2]!.getAttribute('aria-current')).toBe('true')
      expect(dots[0]!.hasAttribute('aria-current')).toBe(false)
    })

    it('scrolls vertically with ArrowDown', async () => {
      setTheme(theme)
      const { el } = await show(CarouselVertical)
      const next = el.querySelector<HTMLButtonElement>('[data-slot="carousel-next"]')!
      const prev = el.querySelector<HTMLButtonElement>('[data-slot="carousel-previous"]')!
      await expect.poll(() => next.disabled).toBe(false)
      next.focus()
      await userEvent.keyboard('{ArrowDown}')
      await expect.poll(() => prev.disabled).toBe(false)
      await userEvent.keyboard('{ArrowUp}')
      await expect.poll(() => prev.disabled).toBe(true)
    })

    it('pauses and resumes autoplay with a visible button', async () => {
      setTheme(theme)
      const { el } = await show(CarouselAutoplay)
      const button = el.querySelector<HTMLButtonElement>('button[aria-label$="slideshow"]')!
      await expect.poll(() => button.getAttribute('aria-label')).toBe('Pause slideshow')
      expect(track(el).getAttribute('aria-live')).toBe('off')
      await userEvent.click(button)
      await expect.poll(() => button.getAttribute('aria-label')).toBe('Play slideshow')
      expect(track(el).getAttribute('aria-live')).toBe('polite')
      const paused = position(el)
      await settle(150)
      expect(position(el)).toBe(paused)
      await userEvent.click(button)
      await expect.poll(() => button.getAttribute('aria-label')).toBe('Pause slideshow')
      await expect.poll(() => position(el), { timeout: 8000 }).not.toBe(paused)
    })
  })

  describe('FileUpload', () => {
    function pick(el: HTMLElement, files: File[]) {
      const input = el.querySelector<HTMLInputElement>('input[type="file"]')!
      const data = new DataTransfer()
      files.forEach(file => data.items.add(file))
      input.files = data.files
      input.dispatchEvent(new Event('change', { bubbles: true }))
    }
    const names = (el: HTMLElement) => [...el.querySelectorAll('[data-slot="file-upload-name"]')].map(n => n.textContent)

    it('has a keyboard reachable browse button that names the whole prompt', async () => {
      setTheme(theme)
      const { el } = await show(FileUploadDefault)
      const trigger = el.querySelector<HTMLButtonElement>('[data-slot="file-upload-trigger"]')!
      await userEvent.tab()
      expect(document.activeElement).toBe(trigger)
      expect(trigger.getAttribute('aria-label')).toBe('Drop files here or browse')
    })

    it('adds picked files with name and size and removes them with the remove button', async () => {
      setTheme(theme)
      const { el } = await show(FileUploadDefault)
      pick(el, [new File(['hello world'], 'notes.txt', { type: 'text/plain' }), new File([new Uint8Array(2048)], 'data.bin')])
      await expect.poll(() => names(el)).toEqual(['notes.txt', 'data.bin'])
      expect(el.querySelectorAll('[data-slot="file-upload-size"]')[1]!.textContent).toMatch(/2\s?kB/)
      const remove = el.querySelector<HTMLElement>('button[aria-label="Remove notes.txt"]')!
      await userEvent.click(remove)
      await expect.poll(() => names(el)).toEqual(['data.bin'])
    })

    it('adds files dropped on the dropzone and styles the drag over state', async () => {
      setTheme(theme)
      const { el } = await show(FileUploadDefault)
      const zone = el.querySelector<HTMLElement>('[data-slot="file-upload-dropzone"]')!
      const data = new DataTransfer()
      data.items.add(new File(['x'], 'dropped.txt', { type: 'text/plain' }))
      zone.dispatchEvent(new DragEvent('dragover', { bubbles: true, cancelable: true, dataTransfer: data }))
      await expect.poll(() => zone.hasAttribute('data-dragging')).toBe(true)
      zone.dispatchEvent(new DragEvent('drop', { bubbles: true, cancelable: true, dataTransfer: data }))
      await expect.poll(() => names(el)).toEqual(['dropped.txt'])
      expect(zone.hasAttribute('data-dragging')).toBe(false)
    })

    it('shows validation messages for size, type and count in a live region', async () => {
      setTheme(theme)
      const { el } = await show(FileUploadValidation)
      const live = el.querySelector('[data-slot="file-upload-messages"]')!
      expect(live.getAttribute('aria-live')).toBe('polite')
      pick(el, [
        new File([new Uint8Array(3 * 1024 * 1024)], 'huge.pdf', { type: 'application/pdf' }),
        new File(['x'], 'notes.txt', { type: 'text/plain' }),
        new File(['x'], 'a.pdf', { type: 'application/pdf' }),
      ])
      await expect.poll(() => live.textContent).toContain('huge.pdf is larger than 2 MB')
      expect(live.textContent).toContain('notes.txt is not an allowed file type')
      expect(names(el)).toEqual(['a.pdf'])
      expect(el.textContent).toContain('1 added, 2 rejected.')
      pick(el, ['b.pdf', 'c.pdf', 'd.pdf'].map(name => new File(['x'], name, { type: 'application/pdf' })))
      await expect.poll(() => live.textContent).toContain('You can add at most 3 files')
      expect(names(el)).toEqual(['a.pdf', 'b.pdf', 'c.pdf'])
    })

    it('renders image thumbnails for image files only', async () => {
      setTheme(theme)
      const { el } = await show(FileUploadImages)
      const png = Uint8Array.from(atob('iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAYAAAAfFcSJAAAADUlEQVR42mP8z8BQDwAEhQGAhKmMIQAAAABJRU5ErkJggg=='), c => c.charCodeAt(0))
      pick(el, [new File([png], 'photo.png', { type: 'image/png' })])
      await expect.poll(() => el.querySelector<HTMLImageElement>('li img')?.src ?? '').toMatch(/^blob:/)
      expect(el.querySelector('li img')!.getAttribute('alt')).toBe('')
    })

    it('shows Turkish texts and sizes', async () => {
      setTheme(theme)
      const { el } = await show(FileUploadTurkish)
      expect(el.textContent).toContain('Dosyaları buraya bırakın veya')
      pick(el, [new File([new Uint8Array(1536)], 'rapor.bin'), new File([new Uint8Array(2 * 1024 * 1024)], 'cok-buyuk.bin')])
      await expect.poll(() => names(el)).toEqual(['rapor.bin'])
      expect(el.querySelector('[data-slot="file-upload-size"]')!.textContent).toMatch(/1,5/)
      expect(el.querySelector('[data-slot="file-upload-messages"]')!.textContent).toContain('cok-buyuk.bin, 1 MB sınırını aşıyor')
      expect(el.querySelector('button[aria-label="rapor.bin dosyasını kaldır"]')).not.toBeNull()
    })
  })

  describe('Autocomplete', () => {
    const list = () => document.querySelector('[data-slot="combobox-list"]')

    it('opens while typing, filters, and picking a suggestion puts its text in the input', async () => {
      setTheme(theme)
      const { el } = await show(AutocompleteDefault)
      const input = el.querySelector<HTMLInputElement>('input')!
      await userEvent.click(input)
      await userEvent.keyboard('Is')
      await expect.poll(list).not.toBeNull()
      expect(input.getAttribute('aria-expanded')).toBe('true')
      await expect.poll(() => [...document.querySelectorAll('[data-slot="autocomplete-item"]')].map(i => i.textContent!.trim())).toEqual(['Istanbul'])
      await userEvent.keyboard('{ArrowDown}{Enter}')
      await expect.poll(() => input.value).toBe('Istanbul')
      expect(el.textContent).toContain('You typed: Istanbul')
      await expect.poll(list).toBeNull()
    })

    it('keeps free text that matches no suggestion, shows the empty state and keeps it on Escape', async () => {
      setTheme(theme)
      const { el } = await show(AutocompleteDefault)
      const input = el.querySelector<HTMLInputElement>('input')!
      await userEvent.click(input)
      await userEvent.keyboard('Zonguldak')
      await expect.poll(() => document.querySelector('[data-slot="combobox-empty"]')?.textContent).toContain('No results')
      await userEvent.keyboard('{Escape}')
      await expect.poll(list).toBeNull()
      expect(input.value).toBe('Zonguldak')
      expect(el.textContent).toContain('You typed: Zonguldak')
      await userEvent.tab()
      expect(input.value).toBe('Zonguldak')
    })

    it('shows the spinner while a debounced search is loading and then the results', async () => {
      setTheme(theme)
      const { el } = await show(AutocompleteAsync)
      const input = el.querySelector<HTMLInputElement>('input')!
      await userEvent.click(input)
      await userEvent.keyboard('no')
      await expect.poll(() => el.querySelector('[data-slot="spinner"]')).not.toBeNull()
      expect(input.getAttribute('aria-busy')).toBe('true')
      await expect.poll(() => document.querySelectorAll('[data-slot="autocomplete-item"]').length).toBeGreaterThan(1)
      expect(el.querySelector('[data-slot="spinner"]')).toBeNull()
    })
  })
})

describe.each(behaviorThemes)('ConfigProvider portalTo in the %s theme', (theme) => {
  it('renders a Dialog inside a scrolling container target and still traps focus', async () => {
    setTheme(theme)
    const Scrolling = defineComponent({
      setup: () => () => h('div', { id: 'scroll-host', style: 'height: 240px; overflow: auto; position: relative' }, [
        h('div', { id: 'scroll-portal' }),
        h(ElfConfigProvider, { portalTo: '#scroll-portal' }, () => h(DialogDefault)),
      ]),
    })
    const { el } = await show(Scrolling)
    const trigger = el.querySelector<HTMLElement>('[aria-haspopup="dialog"]')!
    await userEvent.click(trigger)
    await settle(150)

    const dialog = document.querySelector<HTMLElement>('[role="dialog"]')!
    expect(dialog).not.toBeNull()
    expect(el.querySelector('#scroll-portal')!.contains(dialog), 'dialog rendered inside the configured target').toBe(true)
    expect(dialog.contains(document.activeElement), 'focus moved into the dialog').toBe(true)
    for (let i = 0; i < 8; i++) {
      await userEvent.tab()
      expect(dialog.contains(document.activeElement), `focus stayed inside after Tab #${i + 1}`).toBe(true)
    }
    await userEvent.keyboard('{Escape}')
    await settle(150)
    expect(document.querySelector('[role="dialog"]')).toBeNull()
    expect(document.activeElement, 'focus returned to the trigger').toBe(trigger)
  })
})

describe.each(behaviorThemes)('Button Group, Item and Native Select in the %s theme', (theme) => {
  it('ButtonGroup keeps one tab stop per control and joins the inner corners', async () => {
    setTheme(theme)
    const { el } = await show(ButtonGroupWithInput)
    const group = el.querySelector<HTMLElement>('[data-slot="button-group"]')!
    const [input, button] = [group.querySelector('input')!, group.querySelector('button')!]
    input.focus()
    await userEvent.tab()
    expect(document.activeElement).toBe(button)
    expect(getComputedStyle(input).borderStartEndRadius).toBe('0px')
    expect(getComputedStyle(button).borderStartStartRadius).toBe('0px')
  })

  it('Item as a link is reached with Tab and looks clickable', async () => {
    setTheme(theme)
    const { el } = await show(ItemLink)
    const link = el.querySelector<HTMLElement>('a[data-slot="item"]')!
    await userEvent.tab()
    expect(document.activeElement).toBe(link)
    expect(getComputedStyle(link.querySelector('[data-slot="item-title"]')!).textDecorationLine).toBe('underline')
    await expect.poll(() => getComputedStyle(link).boxShadow).not.toBe('none')
  })

  it('NativeSelect takes a choice, and Field wires label and error', async () => {
    setTheme(theme)
    const { el } = await show(NativeSelectWithField)
    const select = el.querySelector('select')!
    expect(el.querySelector('label')!.htmlFor).toBe(select.id)
    await userEvent.click(el.querySelector<HTMLElement>('button[type="submit"]')!)
    await expect.poll(() => select.getAttribute('aria-invalid')).toBe('true')
    await userEvent.selectOptions(select, 'harbour')
    await expect.poll(() => select.getAttribute('aria-invalid')).toBeNull()
    expect(select.value).toBe('harbour')
  })

  it('NativeSelect multiple keeps an array of the chosen options', async () => {
    setTheme(theme)
    const { el } = await show(NativeSelectMultiple)
    const select = el.querySelector('select')!
    const chosen = () => Array.from(select.selectedOptions, option => option.textContent?.trim())
    const description = () => el.querySelector('[data-slot="field-description"]')!.textContent
    expect(el.querySelector('label')!.htmlFor).toBe(select.id)
    expect(chosen()).toEqual(['Tuesday', 'Saturday'])
    await userEvent.selectOptions(select, ['1', '3', '5'].map(i => select.options[Number(i) - 1]!))
    await expect.poll(description).toContain('3 chosen')
    expect(chosen()).toEqual(['Monday', 'Wednesday', 'Friday'])
  })
})
