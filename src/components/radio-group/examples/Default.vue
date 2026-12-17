<script setup lang="ts">
import { ElfLabel, ElfRadioGroup, ElfRadioGroupItem } from '@xouyi/elfui'
import { ref } from 'vue'

const studio = ref('weaving')
</script>

<template>
  <ElfRadioGroup v-model="studio" aria-label="Studio">
    <div class="flex items-center gap-3">
      <ElfRadioGroupItem id="radio-pottery" value="pottery" />
      <ElfLabel for="radio-pottery">
        Pottery
      </ElfLabel>
    </div>
    <div class="flex items-center gap-3">
      <ElfRadioGroupItem id="radio-printmaking" value="printmaking" />
      <ElfLabel for="radio-printmaking">
        Printmaking
      </ElfLabel>
    </div>
    <div class="flex items-center gap-3">
      <ElfRadioGroupItem id="radio-weaving" value="weaving" />
      <ElfLabel for="radio-weaving">
        Weaving
      </ElfLabel>
    </div>
  </ElfRadioGroup>
</template>
