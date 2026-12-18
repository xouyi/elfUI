<script setup lang="ts">
import { ElfMarkdown } from '@xouyi/elfui'

const source = `# Lesson 2: Adjusting a rear derailleur

A rear derailleur has **two screws**: one sets the low limit and one sets the high limit. Read the [Park Tool guide](https://www.parktool.com) for the full steps.

## Before you start

- Clean the chain
- Check the \`B-tension\` screw
- Tell the workshop lead

1. Put the bike on the stand
2. Shift to the smallest cog
3. Turn the pedals slowly

> Never adjust a derailleur with the bike held only by the saddle.

---

Next: indexing the shifter.`
</script>

<template>
  <ElfMarkdown class="w-full max-w-xl" :source="source" />
</template>
