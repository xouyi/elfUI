<script setup lang="ts">
import { ElfMarkdown } from '@xouyi/elfui'

const source = `Create the drive subsystem and run it in the \`robotInit\` method:

\`\`\`ts title="robot.ts"
const drive = new SwerveDrive({ modules: 4 })
drive.enable()
\`\`\`

Then start the dev server:

\`\`\`bash
bun run dev
\`\`\``
</script>

<template>
  <ElfMarkdown class="w-full max-w-xl" :source="source" code-block />
</template>
