export type Category = 'Engineering' | 'Design' | 'Product' | 'Culture'

export interface Author {
  id: string
  name: string
  role: string
  bio: string
  location: string
}

export interface Section {
  id: string
  title: string
  /** Markdown body without the heading. */
  body: string
}

export interface Article {
  slug: string
  title: string
  excerpt: string
  category: Category
  authorId: string
  date: string
  minutes: number
  /** Static gradient classes for the cover. */
  cover: string
  intro: string
  sections: Section[]
}

export const categories: Category[] = ['Engineering', 'Design', 'Product', 'Culture']

export const authors: Author[] = [
  { id: 'noor', name: 'Noor Haddad', role: 'Staff engineer', bio: 'Noor builds reliable distributed systems and writes about the trade-offs behind them. Before Fieldnotes she ran infrastructure at a logistics startup.', location: 'Lisbon' },
  { id: 'tomas', name: 'Tomas Berg', role: 'Design lead', bio: 'Tomas leads product design and cares about calm, legible interfaces. He sketches on paper first and in code second.', location: 'Gothenburg' },
  { id: 'imani', name: 'Imani Clarke', role: 'Head of product', bio: 'Imani sets the roadmap and runs the weekly review. She believes in small bets and honest retrospectives.', location: 'Nairobi' },
]

const retryBody = `Networks fail in boring ways. A connection resets, a node restarts, a deploy drops a few requests. Most of these failures are *transient*, which means the same request would succeed a moment later.

A retry policy is how a client decides what to do about that. A good one hides small failures from users. A bad one turns a small outage into a large one.`

export const articles: Article[] = [
  {
    slug: 'retries-without-regret',
    title: 'Retries without regret: designing a safe retry policy',
    excerpt: 'Retries hide small failures and amplify big ones. Here is how to get the first effect without the second.',
    category: 'Engineering',
    authorId: 'noor',
    date: 'Dec 2, 2026',
    minutes: 8,
    cover: 'bg-linear-to-br from-primary/50 via-accent to-card',
    intro: retryBody,
    sections: [
      {
        id: 'what-to-retry',
        title: 'Decide what is safe to retry',
        body: `Not every request can be repeated. Reads are almost always safe. Writes are safe only when they are **idempotent**, meaning that applying them twice has the same effect as applying them once.

Before you add a retry, sort your calls into three groups:

- Safe to retry: reads, deletes by id, and writes that carry an idempotency key.
- Retry with care: writes that create something new without a key.
- Never retry automatically: payments and anything with an external side effect.

> A retry is a promise that doing the work twice is harmless. Make sure the promise is true before you make it.

### Use idempotency keys

An idempotency key is a unique value the client generates once per logical operation and sends with every attempt. The server stores the result under that key and returns it for repeats.`,
      },
      {
        id: 'backoff',
        title: 'Back off, and add jitter',
        body: `If every client retries immediately, a struggling server receives *more* traffic exactly when it can least handle it. **Exponential backoff** spaces attempts out, and **jitter** adds randomness so that clients do not all return at the same instant.

\`\`\`ts title="retry.ts"
interface RetryOptions {
  attempts: number
  baseMs: number
  maxMs: number
}

export async function withRetry<T>(run: () => Promise<T>, options: RetryOptions): Promise<T> {
  let lastError: unknown
  for (let attempt = 0; attempt < options.attempts; attempt++) {
    try {
      return await run()
    }
    catch (error) {
      lastError = error
      const ceiling = Math.min(options.maxMs, options.baseMs * 2 ** attempt)
      const delay = Math.random() * ceiling // full jitter
      await new Promise(resolve => setTimeout(resolve, delay))
    }
  }
  throw lastError
}
\`\`\`

Full jitter, shown above, picks a random delay between zero and the current ceiling. It spreads load better than adding a small random amount to a fixed delay.`,
      },
      {
        id: 'budgets',
        title: 'Cap the total with a retry budget',
        body: `Per-request limits are not enough. If every request retries three times, a full outage quadruples your traffic. A **retry budget** limits retries to a fraction of normal traffic, for example 10 percent.

| Strategy | Extra load in an outage | Complexity |
| :-- | :-- | :-- |
| No retries | None | Low |
| Fixed attempts | Up to 4x | Low |
| Backoff with jitter | Up to 4x, spread out | Medium |
| Backoff with a budget | At most 1.1x | High |

Most teams should start with backoff and jitter, then add a budget when a single dependency becomes critical.`,
      },
      {
        id: 'observe',
        title: 'Make retries observable',
        body: `You cannot tune what you cannot see. Record these numbers for every client:

1. The number of attempts per request.
2. The share of requests that needed at least one retry.
3. The time spent waiting between attempts.

When the retry rate rises, you will see the problem before your users report it. Treat a steadily climbing retry rate as an incident of its own.`,
      },
    ],
  },
  {
    slug: 'quiet-interfaces',
    title: 'Quiet interfaces: designing for attention, not engagement',
    excerpt: 'Calm products respect the people using them. Four habits we apply to every screen.',
    category: 'Design',
    authorId: 'tomas',
    date: 'Nov 24, 2026',
    minutes: 6,
    cover: 'bg-linear-to-tr from-chart-2/50 via-card to-primary/30',
    intro: 'Attention is the scarcest thing an interface asks for. We try to ask for less of it, and to give some back.',
    sections: [
      { id: 'one-thing', title: 'Give each screen one job', body: 'A screen with a single clear purpose is easier to scan and easier to trust. When a second job appears, ask whether it needs its own screen.\n\n- Name the job in a single sentence.\n- Remove anything that does not serve it.\n- Move the rest one level deeper.' },
      { id: 'motion', title: 'Use motion to explain, not to decorate', body: 'Motion should answer the question "what just happened?". A panel that slides in from the edge it came from tells people where it lives. A bouncing icon tells them nothing.' },
    ],
  },
  {
    slug: 'small-bets',
    title: 'Small bets, honest reviews: how we plan a quarter',
    excerpt: 'We replaced the annual roadmap with a quarterly cycle of small bets. What worked and what did not.',
    category: 'Product',
    authorId: 'imani',
    date: 'Nov 12, 2026',
    minutes: 7,
    cover: 'bg-linear-to-bl from-chart-4/40 via-accent to-card',
    intro: 'Long roadmaps age quickly. We plan one quarter at a time and treat each commitment as a small bet with a clear way to learn from it.',
    sections: [
      { id: 'bets', title: 'Write the bet down', body: 'Every bet has a **problem**, a **hypothesis** and a **signal** that tells us whether it worked.\n\n| Part | Example |\n| :-- | :-- |\n| Problem | New users abandon setup |\n| Hypothesis | A shorter first step raises completion |\n| Signal | Setup completion rises by 10 points |' },
      { id: 'review', title: 'Review honestly', body: 'At the end of the quarter we review every bet in public, including the ones that failed. A failed bet with a clear lesson is a good outcome.' },
    ],
  },
  {
    slug: 'remote-rituals',
    title: 'Five rituals that keep a remote team close',
    excerpt: 'Small, repeatable habits that make distributed work feel less distant.',
    category: 'Culture',
    authorId: 'imani',
    date: 'Oct 30, 2026',
    minutes: 5,
    cover: 'bg-linear-to-tr from-chart-5/30 via-card to-accent',
    intro: 'Remote teams do not need more meetings. They need a few rituals that people actually look forward to.',
    sections: [
      { id: 'rituals', title: 'The five rituals', body: '1. A written check-in every Monday.\n2. A demo hour every other Thursday.\n3. A shared channel for things we are proud of.\n4. One pairing session per person each week.\n5. A quarterly day together, in person.' },
    ],
  },
  {
    slug: 'design-tokens-in-practice',
    title: 'Design tokens in practice: one source of truth',
    excerpt: 'How a small set of named values keeps design and code from drifting apart.',
    category: 'Design',
    authorId: 'tomas',
    date: 'Oct 14, 2026',
    minutes: 6,
    cover: 'bg-linear-to-br from-chart-3/40 via-card to-accent',
    intro: 'A token is a named decision. When colour, spacing and radius are named once, a redesign becomes a small change instead of a rewrite.',
    sections: [
      { id: 'naming', title: 'Name by purpose', body: 'Name tokens by what they are **for**, not what they look like. `surface-raised` survives a rebrand; `light-grey` does not.' },
      { id: 'code', title: 'Expose tokens as variables', body: '```css title="tokens.css"\n:root {\n  --surface: oklch(0.2 0 0);\n  --surface-raised: oklch(0.25 0 0);\n  --radius: 0.5rem;\n}\n```\n\nComponents read the variables and never a raw value.' },
    ],
  },
  {
    slug: 'incident-reviews',
    title: 'Blameless incident reviews that people want to attend',
    excerpt: 'A format that turns outages into shared learning rather than finger pointing.',
    category: 'Engineering',
    authorId: 'noor',
    date: 'Sep 28, 2026',
    minutes: 6,
    cover: 'bg-linear-to-bl from-warning/30 via-card to-primary/20',
    intro: 'An incident review is successful when the same failure becomes less likely, not when someone is held responsible.',
    sections: [
      { id: 'timeline', title: 'Start with the timeline', body: 'Build a timeline from logs and chat before anyone speaks. Facts first, interpretation second.' },
      { id: 'actions', title: 'End with owned actions', body: 'Every action has **one owner** and a date. Actions without an owner are wishes.' },
    ],
  },
]
