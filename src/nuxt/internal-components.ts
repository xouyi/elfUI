/**
 * Component files that are implementation details: they are not exported from the package root, so the Nuxt module does
 * not auto-register them either (auto-registered means public). `module.test.ts` keeps this list and `src/index.ts` in sync.
 */
export const elfInternalComponents = ['ChartXY', 'ToastItem', 'ToastList'] as const
