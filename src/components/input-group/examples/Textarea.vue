<script setup lang="ts">
import { ElfInputGroup, ElfInputGroupAddon, ElfInputGroupButton, ElfInputGroupText, ElfTextarea } from '@xouyi/elfui'
import { ArrowUp } from '@lucide/vue'
import { computed, ref } from 'vue'

const message = ref('')
const sent = ref('')
const count = computed(() => message.value.length)

function send() {
  sent.value = message.value
  message.value = ''
}
</script>

<template>
  <div class="flex w-full max-w-md flex-col gap-2">
    <ElfInputGroup>
      <ElfTextarea v-model="message" placeholder="Write a message" aria-label="Message" />
      <ElfInputGroupAddon align="block-end">
        <ElfInputGroupText>{{ count }} / 280</ElfInputGroupText>
        <ElfInputGroupButton variant="default" size="icon-sm" class="ms-auto" aria-label="Send message" :disabled="count === 0" @click="send">
          <ArrowUp aria-hidden="true" />
        </ElfInputGroupButton>
      </ElfInputGroupAddon>
    </ElfInputGroup>
    <p v-if="sent" class="text-sm text-muted-foreground">
      Sent: {{ sent }}
    </p>
  </div>
</template>
