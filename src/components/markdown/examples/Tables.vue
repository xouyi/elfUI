<script setup lang="ts">
import { ElfMarkdown } from '@xouyi/elfui'

const source = `| Wheel | Hub | Status |
| :-- | :-- | :-- |
| Front | Dynamo | Ready |
| Rear | Standard | Ready |
| Spare | Fixed gear | Truing |

- [x] Mount the tyres
- [x] Fit the brake pads
- [ ] Tension the spokes

![A bicycle icon](data:image/gif;base64,R0lGODlhAQABAAAAACH5BAEKAAEALAAAAAABAAEAAAICTAEAOw==)`
</script>

<template>
  <ElfMarkdown class="w-full max-w-xl" :source="source" />
</template>
