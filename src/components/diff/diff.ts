export type DiffKind = 'equal' | 'insert' | 'delete'
export type DiffGranularity = 'word' | 'line'

export interface DiffSegment {
  kind: DiffKind
  /** The text of the segment, with its original whitespace. */
  text: string
}

/** Splits text into words, runs of whitespace and single punctuation marks, so joining the tokens gives the text back. */
export function tokenizeWords(text: string): string[] {
  return text.match(/\s+|[\p{L}\p{N}_]+|[^\s\p{L}\p{N}_]/gu) ?? []
}

/** Splits text into lines, each keeping its line break, so joining the tokens gives the text back. */
export function tokenizeLines(text: string): string[] {
  return text.match(/[^\n]*\n|[^\n]+$/g) ?? []
}

interface Op {
  kind: DiffKind
  token: string
}

/**
 * Myers' O(ND) difference algorithm on two token lists. Returns one operation per token, in order. Used for both words
 * and lines; `maxEdits` stops the search early on very different inputs.
 */
export function myers(a: string[], b: string[], maxEdits = Number.POSITIVE_INFINITY): Op[] | null {
  const n = a.length
  const m = b.length
  const max = Math.min(n + m, maxEdits)
  const offset = max + 1
  const v = new Int32Array(2 * max + 3)
  const trace: Int32Array[] = []

  let found = -1
  for (let d = 0; d <= max && found < 0; d++) {
    trace.push(v.slice())
    for (let k = -d; k <= d; k += 2) {
      let x = k === -d || (k !== d && v[offset + k - 1]! < v[offset + k + 1]!) ? v[offset + k + 1]! : v[offset + k - 1]! + 1
      let y = x - k
      while (x < n && y < m && a[x] === b[y]) {
        x++
        y++
      }
      v[offset + k] = x
      if (x >= n && y >= m) {
        found = d
        break
      }
    }
  }
  if (found < 0) return null

  const ops: Op[] = []
  let x = n
  let y = m
  for (let d = found; d > 0; d--) {
    const prev = trace[d]!
    const k = x - y
    const prevK = k === -d || (k !== d && prev[offset + k - 1]! < prev[offset + k + 1]!) ? k + 1 : k - 1
    const prevX = prev[offset + prevK]!
    const prevY = prevX - prevK
    while (x > prevX && y > prevY) {
      x--
      y--
      ops.push({ kind: 'equal', token: a[x]! })
    }
    if (x === prevX) ops.push({ kind: 'insert', token: b[prevY]! })
    else ops.push({ kind: 'delete', token: a[prevX]! })
    x = prevX
    y = prevY
  }
  while (x > 0 && y > 0) {
    x--
    y--
    ops.push({ kind: 'equal', token: a[x]! })
  }
  return ops.reverse()
}

function mergeSegments(ops: Op[]): DiffSegment[] {
  const out: DiffSegment[] = []
  for (const op of ops) {
    const last = out[out.length - 1]
    if (last && last.kind === op.kind) last.text += op.token
    else out.push({ kind: op.kind, text: op.token })
  }
  return out
}

/** Within a run of changes, puts the deletions before the insertions, so a replacement reads "old, then new". */
function normalizeRuns(ops: Op[]): Op[] {
  const out: Op[] = []
  let i = 0
  while (i < ops.length) {
    if (ops[i]!.kind === 'equal') {
      out.push(ops[i++]!)
      continue
    }
    const deletes: Op[] = []
    const inserts: Op[] = []
    while (i < ops.length && ops[i]!.kind !== 'equal') {
      (ops[i]!.kind === 'delete' ? deletes : inserts).push(ops[i++]!)
    }
    out.push(...deletes, ...inserts)
  }
  return out
}

/**
 * Whitespace that sits between two changes is not worth showing as unchanged: "a b" to "c d" reads better as one
 * replacement than as two with a gap. This turns such whitespace into a deletion and an insertion.
 */
function absorbWhitespace(ops: Op[]): Op[] {
  const out: Op[] = []
  for (let i = 0; i < ops.length; i++) {
    const op = ops[i]!
    const before = out[out.length - 1]
    const after = ops[i + 1]
    if (op.kind === 'equal' && /^\s+$/.test(op.token) && before && before.kind !== 'equal' && after && after.kind !== 'equal') {
      out.push({ kind: 'delete', token: op.token }, { kind: 'insert', token: op.token })
    }
    else {
      out.push(op)
    }
  }
  return normalizeRuns(out)
}

/** Above this many tokens on a side the diff is not computed: the whole text counts as replaced. */
export const DIFF_TOKEN_LIMIT = 4000

/**
 * Computes the difference between two texts as a list of segments. `word` compares words, whitespace and punctuation;
 * `line` compares whole lines. Concatenating the `equal` and `delete` segments gives `before`; the `equal` and `insert`
 * segments give `after`.
 */
export function diffText(before: string, after: string, granularity: DiffGranularity = 'word'): DiffSegment[] {
  const tokenize = granularity === 'line' ? tokenizeLines : tokenizeWords
  let a = tokenize(before)
  const b = tokenize(after)
  // A final line without a break and the same line with one are different tokens; compare them as the same line.
  if (granularity === 'line') {
    const aLast = a[a.length - 1]
    const bLast = b[b.length - 1]
    if (aLast !== undefined && bLast !== undefined && aLast.replace(/\n$/, '') === bLast.replace(/\n$/, '')) {
      a = [...a.slice(0, -1), bLast]
    }
  }
  if (a.length === 0 && b.length === 0) return []
  const ops = a.length > DIFF_TOKEN_LIMIT || b.length > DIFF_TOKEN_LIMIT ? null : myers(a, b)
  if (!ops) {
    return [
      ...(before ? [{ kind: 'delete' as const, text: before }] : []),
      ...(after ? [{ kind: 'insert' as const, text: after }] : []),
    ]
  }
  return mergeSegments(granularity === 'word' ? absorbWhitespace(ops) : normalizeRuns(ops))
}
