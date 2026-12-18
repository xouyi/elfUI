<script setup lang="ts">
import { ElfMarkdown } from '@xouyi/elfui'

const source = `Create the order queue and start it in the \`setup\` method:

\`\`\`ts title="queue.ts"
const queue = new OrderQueue({ workers: 4 })
queue.start()
\`\`\`

Then start the dev server:

\`\`\`bash
bun run dev
\`\`\``
</script>

<template>
  <ElfMarkdown class="w-full max-w-xl" :source="source" code-block />
</template>
