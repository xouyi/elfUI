<script setup lang="ts">
import type { TagsInputProps } from './index'
import { reactiveOmit } from '@vueuse/core'
import { TagsInputRoot, useForwardPropsEmits } from 'reka-ui'
import { computed, useAttrs } from 'vue'
import { useElfLocale } from '../../composables/use-elf-locale'
import { glassClasses } from '../../lib/glass'
import { cn } from '../../lib/utils'
import { useFieldContext } from '../field'
import { tagsInputClass } from './index'
import TagsInputClear from './TagsInputClear.vue'
import TagsInputInput from './TagsInputInput.vue'
import TagsInputItem from './TagsInputItem.vue'
import TagsInputItemDelete from './TagsInputItemDelete.vue'
import TagsInputItemText from './TagsInputItemText.vue'

// The naming and state attributes belong on the text input, not on the surface around it.
defineOptions({
  inheritAttrs: false,
})

const props = withDefaults(defineProps<TagsInputProps>(), {
  addOnPaste: true,
  addOnBlur: false,
  addOnTab: false,
  clearable: false,
  disabled: false,
  duplicate: false,
  glass: false,
  max: 0,
  required: false,
})
// Reka emits `invalid` for a rejected tag; it is re-emitted as `reject` (the same word FileUpload uses).
const emits = defineEmits<{
  /** Emitted with the new list whenever a tag is added or removed. */
  'update:modelValue': [payload: string[]]
  /** Emitted with the rejected text when a tag is a duplicate or the `max` is reached. */
  'reject': [payload: string]
  /** Emitted with the tag that was added. */
  'addTag': [payload: string]
  /** Emitted with the tag that was removed. */
  'removeTag': [payload: string]
}>()

function onReject(tag: unknown) {
  emits('reject', String(tag))
}

const attrs = useAttrs()
const INPUT_ATTRS = ['aria-label', 'aria-labelledby', 'aria-describedby', 'aria-invalid', 'aria-required', 'aria-errormessage', 'autofocus']
// Inside an ElfField the field also reports its invalid state (an explicit `aria-invalid` attribute wins).
const field = useFieldContext()
const invalid = computed(() => props.invalid || Boolean(field?.invalid.value))
const inputAttrs = computed(() => ({
  ...(invalid.value && { 'aria-invalid': 'true' }),
  ...Object.fromEntries(Object.entries(attrs).filter(([key]) => INPUT_ATTRS.includes(key))),
}))
const rootAttrs = computed(() => Object.fromEntries(Object.entries(attrs).filter(([key]) => !INPUT_ATTRS.includes(key))))

const { t } = useElfLocale()
const delegatedProps = reactiveOmit(props, 'class', 'glass', 'clearable', 'clearLabel', 'placeholder', 'invalid')
const forwarded = useForwardPropsEmits(delegatedProps, emits as never)
</script>

<template>
  <TagsInputRoot
    v-slot="slotProps"
    data-slot="tags-input"
    data-elf-corner="flat"
    :data-glass="props.glass ? '' : undefined"
    v-bind="{ ...rootAttrs, ...forwarded }"
    :class="cn(tagsInputClass, props.glass && glassClasses, props.class)"
    @invalid="onReject"
  >
    <slot v-bind="slotProps">
      <TagsInputItem v-for="tag in slotProps.modelValue" :key="String(tag)" :value="tag">
        <TagsInputItemText />
        <TagsInputItemDelete />
      </TagsInputItem>
      <TagsInputInput v-bind="inputAttrs" :placeholder="props.placeholder ?? t('addTag')" />
      <TagsInputClear v-if="props.clearable && slotProps.modelValue.length > 0" :label="props.clearLabel" />
    </slot>
  </TagsInputRoot>
</template>
