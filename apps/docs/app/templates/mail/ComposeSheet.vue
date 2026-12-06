<script setup lang="ts">
import { emailPattern } from './data'

const emit = defineEmits<{ send: [to: string, subject: string, body: string] }>()
const open = defineModel<boolean>('open', { required: true })
const form = reactive({ to: '', subject: '', body: '' })
const submitted = ref(false)
const errors = computed(() => ({
  to: emailPattern.test(form.to) ? '' : 'Enter a valid recipient address.',
  subject: form.subject.trim() ? '' : 'Add a subject.',
}))

watch(open, (isOpen) => {
  if (isOpen) {
    Object.assign(form, { to: '', subject: '', body: '' })
    submitted.value = false
  }
})

function send() {
  submitted.value = true
  if (errors.value.to || errors.value.subject) return
  emit('send', form.to, form.subject.trim(), form.body)
  open.value = false
}
</script>

<template>
  <ElfSheet v-model:open="open">
    <ElfSheetContent side="right" class="sm:max-w-lg">
      <form class="flex h-full flex-col gap-5" novalidate @submit.prevent="send">
        <ElfSheetHeader>
          <ElfSheetTitle>New message</ElfSheetTitle>
          <ElfSheetDescription>It is saved to Sent when you send it.</ElfSheetDescription>
        </ElfSheetHeader>
        <div class="grid gap-5 px-4">
          <ElfField label="To" required :error="submitted ? errors.to : ''">
            <ElfFieldControl>
              <ElfInput v-model="form.to" type="email" autocomplete="off" placeholder="name@example.com" />
            </ElfFieldControl>
          </ElfField>
          <ElfField label="Subject" required :error="submitted ? errors.subject : ''">
            <ElfFieldControl>
              <ElfInput v-model="form.subject" autocomplete="off" />
            </ElfFieldControl>
          </ElfField>
          <ElfField label="Message">
            <ElfFieldControl>
              <ElfTextarea v-model="form.body" :rows="8" />
            </ElfFieldControl>
          </ElfField>
        </div>
        <ElfSheetFooter class="mt-auto">
          <ElfSheetClose as-child>
            <ElfButton type="button" variant="outline">
              Discard
            </ElfButton>
          </ElfSheetClose>
          <ElfButton type="submit">
            Send
          </ElfButton>
        </ElfSheetFooter>
      </form>
    </ElfSheetContent>
  </ElfSheet>
</template>
