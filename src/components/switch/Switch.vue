<script setup lang="ts">
import type { SwitchRootEmits } from 'reka-ui'
import type { SwitchProps } from './index'
import { reactiveOmit } from '@vueuse/core'
import { SwitchRoot, SwitchThumb, useForwardPropsEmits } from 'reka-ui'
import { computed } from 'vue'
import { cn } from '../../lib/utils'
import { useFieldContext } from '../field'
import { switchVariants } from './index'

const props = withDefaults(defineProps<SwitchProps>(), {
  size: 'default',
})
const emits = defineEmits<SwitchRootEmits>()

const delegatedProps = reactiveOmit(props, 'class', 'size', 'invalid')
const forwarded = useForwardPropsEmits(delegatedProps, emits)

// Inside an ElfField the switch also reports the field's invalid state.
const field = useFieldContext()
const invalid = computed(() => props.invalid || Boolean(field?.invalid.value))
</script>

<template>
  <SwitchRoot
    v-slot="slotProps"
    data-slot="switch"
    :data-size="props.size"
    :aria-invalid="invalid ? 'true' : undefined"
    v-bind="forwarded"
    :class="cn(switchVariants({ size: props.size }), props.class)"
  >
    <SwitchThumb
      data-slot="switch-thumb"
      class="pointer-events-none block size-5 rounded-(--elf-radius-pill) bg-muted-foreground transition-transform data-[state=checked]:translate-x-5 data-[state=checked]:bg-primary-foreground group-data-[size=sm]/switch:size-4 group-data-[size=sm]/switch:data-[state=checked]:translate-x-4 motion-reduce:transition-none"
    >
      <slot name="thumb" v-bind="slotProps" />
    </SwitchThumb>
  </SwitchRoot>
</template>
