<script setup lang="ts">
import type { NotesProps } from './index'
import { Primitive } from 'reka-ui'
import { provide, useId } from 'vue'
import { cn } from '../../lib/utils'
import { createNotesContext, notesContextKey } from './context'

const props = withDefaults(defineProps<NotesProps>(), {
  as: 'div',
})

// One registry per instance (never module state), so server rendering cannot leak numbers between requests.
provide(notesContextKey, createNotesContext(`notes-${useId()}`))
</script>

<template>
  <Primitive data-slot="notes" :as="props.as" :class="cn(props.class)">
    <slot />
  </Primitive>
</template>
