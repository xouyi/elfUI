/**
 * Lazy loader for the optional chart libraries (`@unovis/vue` and `@unovis/ts`). Apps that never render a chart do not
 * download them. The promise is cached per module graph (the modules are stateless), and a failed import is retried.
 */
export type ChartLib = typeof import('@unovis/vue') & { ts: typeof import('@unovis/ts') }

let pending: Promise<ChartLib> | undefined

/** Imports `@unovis/vue` and `@unovis/ts` once. */
export function loadChartLib(): Promise<ChartLib> {
  pending ??= Promise.all([import('@unovis/vue'), import('@unovis/ts')])
    .then(([vue, ts]) => ({ ...vue, ts }) as ChartLib)
    .catch((error) => {
      pending = undefined
      throw error
    })
  return pending
}
