<script setup lang="ts">
import type { LinkProps } from './index'
import { ArrowRight, ExternalLink } from '@lucide/vue'
import { Primitive } from 'reka-ui'
import { useAttrs } from 'vue'
import { useElfLocale } from '../../composables/use-elf-locale'
import { cn } from '../../lib/utils'
import { linkVariants } from './index'

const props = withDefaults(defineProps<LinkProps>(), {
  as: 'a',
  variant: 'inline',
  external: undefined,
  arrow: false,
})

defineSlots<{
  /** The link text. Write text that says where the link goes ("Match Q12 report"), not "click here". */
  default?: () => unknown
}>()

const attrs = useAttrs()
const { t } = useElfLocale()

// Read during render, so a changing `target` attribute is picked up when the parent re-renders.
function isExternal() {
  return props.external ?? attrs.target === '_blank'
}
</script>

<template>
  <Primitive
    data-slot="link"
    :data-variant="props.variant"
    :data-external="isExternal() ? '' : undefined"
    :target="props.external ? '_blank' : undefined"
    :rel="isExternal() ? 'noopener noreferrer' : undefined"
    :as="props.as"
    :as-child="props.asChild"
    :class="cn(linkVariants({ variant: props.variant }), props.class)"
  >
    <slot v-if="props.asChild" />
    <template v-else>
      <slot />
      <ExternalLink
        v-if="isExternal()"
        aria-hidden="true"
        :class="props.variant === 'standalone' ? 'size-4' : 'ms-0.5 inline size-[0.875em] align-[-0.0625em]'"
      />
      <span v-if="isExternal()" class="sr-only">{{ ` ${props.externalLabel ?? t('opensInNewTab')}` }}</span>
      <ArrowRight v-else-if="props.arrow" aria-hidden="true" :class="props.variant === 'standalone' ? 'size-4' : 'ms-0.5 inline size-[0.875em] align-[-0.0625em]'" />
    </template>
  </Primitive>
</template>
