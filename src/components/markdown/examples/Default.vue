<script setup lang="ts">
import { ElfMarkdown } from '@xouyi/elfui'

const source = `# Lesson 2: Driving a swerve module

A swerve module has **two motors**: one steers the wheel and one drives it. Read the [WPILib docs](https://docs.wpilib.org) for the full API.

## Before you start

- Charge the battery
- Check the \`CAN\` wiring
- Tell the pit crew

1. Enable the robot
2. Rotate the module to \`0\` degrees
3. Drive forward slowly

> Never test a swerve drive on the floor without the robot on blocks.

---

Next: field-oriented control.`
</script>

<template>
  <ElfMarkdown class="w-full max-w-xl" :source="source" />
</template>
