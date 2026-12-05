<script setup lang="ts">
import { ElfMarkdown } from '@xouyi/elfui'

// Hostile input: none of it runs. With `html`, the dangerous parts are removed; without it, the HTML is shown as text.
const source = `Hello <strong>team</strong>

<script>alert('xss')<\/script>

<img src="x" onerror="alert('xss')" alt="broken">

[Click me](javascript:alert('xss')) or [read more](https://example.com).`
</script>

<template>
  <div class="flex w-full max-w-xl flex-col gap-6">
    <div>
      <p class="mb-2 text-sm font-medium">
        html enabled (sanitized)
      </p>
      <ElfMarkdown html :source="source" />
    </div>
    <div>
      <p class="mb-2 text-sm font-medium">
        html disabled (default)
      </p>
      <ElfMarkdown :source="source" />
    </div>
  </div>
</template>
