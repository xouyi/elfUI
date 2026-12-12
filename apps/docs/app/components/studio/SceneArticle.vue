<template>
  <article class="@container grid min-w-0 gap-6 bg-background p-5 text-foreground @md:p-10">
    <header class="grid max-w-prose gap-3">
      <p class="text-sm font-medium text-muted-foreground">
        Season notes, week 6
      </p>
      <h3 class="font-display text-4xl leading-[1.05] font-semibold text-balance @md:text-6xl">
        What we learned from eleven bad matches
      </h3>
      <p class="text-lg text-pretty text-muted-foreground">
        A drivetrain that browns out, an intake that jams on tilted cargo, and a pit crew that finally agreed on one checklist.
      </p>
    </header>
    <div class="grid max-w-prose gap-4 leading-relaxed text-pretty">
      <p>
        By Saturday the robot could score from anywhere on the field, and lose from anywhere too. The cause was never the code. The main breaker sat
        one millimetre proud of its mount, and every hard turn pulled it a little further out.
      </p>
      <blockquote class="border-l-4 border-primary pl-4 font-display text-2xl leading-snug text-balance">
        If a fix needs a speech to explain, it is not finished.
      </blockquote>
      <p>
        We now log every battery with a number on the case and a reading before each match. The log is a plain file, easy to read and easy to diff:
      </p>
      <pre class="overflow-x-auto border bg-muted p-3 font-mono text-sm leading-relaxed"><code>match=Q14 battery=3 vbat=12.6 cycle=18ms
match=Q15 battery=1 vbat=12.4 cycle=19ms</code></pre>
      <p>
        Read the full checklist in the <a href="#article" class="font-medium text-primary underline underline-offset-4" @click.prevent>pit crew handbook</a>,
        or skip to the <a href="#article" class="font-medium text-primary underline underline-offset-4" @click.prevent>battery rotation chart</a>. Inline code such as
        <code class="bg-muted px-1 font-mono text-[0.9em]">vbat</code> stays in the monospace face.
      </p>
    </div>
  </article>
</template>
