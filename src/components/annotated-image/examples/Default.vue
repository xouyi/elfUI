<script setup lang="ts">
import { ElfAnnotatedImage } from '@xouyi/elfui'

// Positions are percentages of the diagram, so the markers stay on their parts when it scales.
const annotations = [
  { x: 31.25, y: 50, title: 'Drive motor', body: 'Powers one side of the drivetrain through the gearbox.' },
  { x: 50, y: 50, title: 'Gearbox', body: 'Reduces motor speed and raises torque before the wheels.' },
  { x: 67.5, y: 33.3, title: 'Battery', body: 'Sits low and central so the robot does not tip when it accelerates.' },
  { x: 18.75, y: 20, title: 'Front-left wheel', body: 'Rides on the same shaft as the gearbox output on its side.' },
]
</script>

<template>
  <div class="w-[38rem] max-w-full">
    <ElfAnnotatedImage :annotations="annotations" label="Drivetrain parts">
      <svg viewBox="0 0 160 90" role="img" aria-label="Top view of a robot drivetrain: a rectangular chassis with a wheel at each corner, a motor and gearbox in the middle and a battery on the right" class="size-full">
        <rect x="30" y="20" width="100" height="50" class="fill-card stroke-muted-foreground" stroke-width="1.5" />
        <rect x="20" y="12" width="20" height="12" class="fill-secondary stroke-muted-foreground" />
        <rect x="120" y="12" width="20" height="12" class="fill-secondary stroke-muted-foreground" />
        <rect x="20" y="66" width="20" height="12" class="fill-secondary stroke-muted-foreground" />
        <rect x="120" y="66" width="20" height="12" class="fill-secondary stroke-muted-foreground" />
        <rect x="40" y="38" width="20" height="14" class="fill-muted stroke-muted-foreground" />
        <rect x="70" y="38" width="20" height="14" class="fill-secondary stroke-muted-foreground" />
        <line x1="60" y1="45" x2="70" y2="45" class="stroke-muted-foreground" stroke-width="1.5" />
        <rect x="96" y="24" width="24" height="12" class="fill-muted stroke-muted-foreground" />
      </svg>
      <template #caption>
        Sample diagram, drawn for this page.
      </template>
    </ElfAnnotatedImage>
  </div>
</template>
