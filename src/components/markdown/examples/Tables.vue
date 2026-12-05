<script setup lang="ts">
import { ElfMarkdown } from '@xouyi/elfui'

const source = `| Module | Motor | Status |
| :-- | :-- | :-- |
| Front left | NEO | Ready |
| Front right | NEO | Ready |
| Back left | Kraken | Calibrating |

- [x] Mount the modules
- [x] Wire the CAN bus
- [ ] Tune the PID gains

![A robot icon](data:image/gif;base64,R0lGODlhAQABAAAAACH5BAEKAAEALAAAAAABAAEAAAICTAEAOw==)`
</script>

<template>
  <ElfMarkdown class="w-full max-w-xl" :source="source" />
</template>
