<script setup lang="ts">
const uid = useId()
const level = ref([60])
const notify = ref(true)
const auto = ref(false)
const choice = ref('counter2')
</script>

<template>
  <div class="@container grid min-w-0 gap-6 bg-background p-4 text-foreground @md:p-6">
    <div class="grid gap-6 @lg:grid-cols-2">
      <section class="grid content-start gap-4" aria-label="Text fields">
        <div class="grid gap-2">
          <ElfLabel :for="`${uid}-a`">
            Default input
          </ElfLabel>
          <ElfInput :id="`${uid}-a`" placeholder="Order number" />
        </div>
        <div class="grid gap-2">
          <ElfLabel :for="`${uid}-b`">
            Underline input
          </ElfLabel>
          <ElfInput :id="`${uid}-b`" variant="underline" model-value="Sourdough" />
        </div>
        <div class="grid gap-2">
          <ElfLabel :for="`${uid}-c`">
            Soft input
          </ElfLabel>
          <ElfInput :id="`${uid}-c`" variant="soft" placeholder="Search the recipe list" />
        </div>
        <div class="grid gap-2">
          <ElfLabel :for="`${uid}-d`">
            Field with an error
          </ElfLabel>
          <ElfInput :id="`${uid}-d`" model-value="12x" aria-invalid="true" :aria-describedby="`${uid}-d-err`" />
          <p :id="`${uid}-d-err`" class="text-sm text-destructive-text">
            Use digits only, for example 1042.
          </p>
        </div>
        <div class="grid gap-2">
          <ElfLabel :for="`${uid}-e`">
            Pickup counter
          </ElfLabel>
          <ElfSelect v-model="choice">
            <ElfSelectTrigger :id="`${uid}-e`">
              <span>{{ choice === 'counter2' ? 'Counter 2' : choice === 'counter1' ? 'Counter 1' : 'Kitchen window' }}</span>
            </ElfSelectTrigger>
            <ElfSelectContent>
              <ElfSelectItem value="counter1">
                Counter 1
              </ElfSelectItem>
              <ElfSelectItem value="counter2">
                Counter 2
              </ElfSelectItem>
              <ElfSelectItem value="practice">
                Kitchen window
              </ElfSelectItem>
            </ElfSelectContent>
          </ElfSelect>
        </div>
      </section>

      <section class="grid content-start gap-4" aria-label="Selection and feedback">
        <div class="flex items-center gap-3">
          <ElfSwitch :id="`${uid}-n`" v-model="notify" />
          <ElfLabel :for="`${uid}-n`">
            Notify me when my order is ready
          </ElfLabel>
        </div>
        <div class="flex items-center gap-3">
          <ElfSwitch :id="`${uid}-m`" v-model="auto" />
          <ElfLabel :for="`${uid}-m`">
            Share oven readings with the kitchen
          </ElfLabel>
        </div>
        <div class="grid gap-3">
          <ElfLabel :for="`${uid}-s`">
            Mixer speed: <span class="tabular-nums">{{ level[0] }}%</span>
          </ElfLabel>
          <ElfSlider :id="`${uid}-s`" v-model="level" :min="0" :max="100" :step="5" aria-label="Mixer speed in percent" />
        </div>
        <ElfTabs default-value="queue">
          <ElfTabsList aria-label="Preview tabs">
            <ElfTabsTrigger value="queue">
              Queue
            </ElfTabsTrigger>
            <ElfTabsTrigger value="ovens">
              Ovens
            </ElfTabsTrigger>
            <ElfTabsTrigger value="notes">
              Notes
            </ElfTabsTrigger>
          </ElfTabsList>
          <ElfTabsContent value="queue" class="text-sm text-muted-foreground">
            Three orders before yours. The queue moves about every six minutes.
          </ElfTabsContent>
          <ElfTabsContent value="ovens" class="text-sm text-muted-foreground">
            Oven 4, next to the proofing room.
          </ElfTabsContent>
          <ElfTabsContent value="notes" class="text-sm text-muted-foreground">
            Nothing yet. Add a note from the kitchen crew.
          </ElfTabsContent>
        </ElfTabs>
        <div class="flex flex-wrap gap-2">
          <ElfButton>Primary</ElfButton>
          <ElfButton variant="secondary">
            Secondary
          </ElfButton>
          <ElfButton variant="outline">
            Outline
          </ElfButton>
          <ElfButton variant="destructive">
            Delete
          </ElfButton>
          <ElfButton variant="ghost">
            Ghost
          </ElfButton>
        </div>
      </section>
    </div>
    <div class="grid gap-3 @lg:grid-cols-2">
      <ElfAlert variant="success" role="none">
        <ElfAlertTitle>Inspection passed</ElfAlertTitle>
        <ElfAlertDescription>You are cleared to open.</ElfAlertDescription>
      </ElfAlert>
      <ElfAlert variant="destructive" role="none">
        <ElfAlertTitle>Could not save</ElfAlertTitle>
        <ElfAlertDescription>Check your connection and try again.</ElfAlertDescription>
      </ElfAlert>
      <ElfAlert variant="info" role="none">
        <ElfAlertTitle>Data syncs at 18:00</ElfAlertTitle>
        <ElfAlertDescription>Offline entries upload automatically.</ElfAlertDescription>
      </ElfAlert>
      <ElfAlert variant="warning" role="none">
        <ElfAlertTitle>Flour is low</ElfAlertTitle>
        <ElfAlertDescription>Reorder it before the next bake.</ElfAlertDescription>
      </ElfAlert>
    </div>
  </div>
</template>
