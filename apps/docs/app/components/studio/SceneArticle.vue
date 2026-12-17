<template>
  <article class="@container grid min-w-0 gap-6 bg-background p-5 text-foreground @md:p-10">
    <header class="grid max-w-prose gap-3">
      <p class="text-sm font-medium text-muted-foreground">
        Kitchen notes, week 6
      </p>
      <h3 class="font-display text-4xl leading-[1.05] font-semibold text-balance @md:text-6xl">
        What we learned from eleven burnt batches
      </h3>
      <p class="text-lg text-pretty text-muted-foreground">
        A proofing box that overheats, a mixer that stalls on stiff dough, and a kitchen crew that finally agreed on one checklist.
      </p>
    </header>
    <div class="grid max-w-prose gap-4 leading-relaxed text-pretty">
      <p>
        By Saturday the bakery could sell out from anywhere in the shop, and run short from anywhere too. The cause was never the recipe. The oven door sat
        one millimetre proud of its frame, and every hard slam pulled it a little further out.
      </p>
      <blockquote class="border-l-4 border-primary pl-4 font-display text-2xl leading-snug text-balance">
        If a fix needs a speech to explain, it is not finished.
      </blockquote>
      <p>
        We now log every oven with a number on the door and a reading before each bake. The log is a plain file, easy to read and easy to diff:
      </p>
      <pre class="overflow-x-auto border bg-muted p-3 font-mono text-sm leading-relaxed"><code>batch=B14 oven=3 temp=210 proof=18min
batch=B15 oven=1 temp=205 proof=19min</code></pre>
      <p>
        Read the full checklist in the <a href="#article" class="font-medium text-primary underline underline-offset-4" @click.prevent>kitchen crew handbook</a>,
        or skip to the <a href="#article" class="font-medium text-primary underline underline-offset-4" @click.prevent>oven rotation chart</a>. Inline code such as
        <code class="bg-muted px-1 font-mono text-[0.9em]">temp</code> stays in the monospace face.
      </p>
    </div>
  </article>
</template>
