/**
 * Which local `.vue` file a tag of an SFC stands for, as far as it is cheap to know:
 * relative default imports, and Nuxt auto-imported components from `components/` or `app/components/`
 * beside the nearest `nuxt.config`. Aliased imports (`~/`, `@/`), async components and custom
 * component directories are not resolved.
 */
import { existsSync, readdirSync, realpathSync } from 'node:fs'
import { dirname, join, relative, resolve, sep } from 'node:path'
import { pascal } from './sfc'
import type { Sfc } from './sfc'

const IMPORT = /^[ \t]*import\s+([A-Za-z_$][\w$]*)\s*(?:,\s*\{[^}]*\})?\s*from\s*['"](\.\.?\/[^'"]+\.vue)['"]/gm

const words = (s: string) => pascal(s).match(/[A-Z]+(?![a-z])\d*|[A-Z]?[a-z\d]+|[A-Z]/g) ?? []

/** Nuxt's naming: the directory path prefixes the file name, without repeating the words they share. */
export function nuxtName(path: string): string {
  const parts = path.replace(/(\.(client|server|global))?\.vue$/, '').split('/')
  const file = parts.pop()!
  const prefix = parts.flatMap(words)
  const name = file === 'index' ? [] : words(file)
  let shared = Math.min(prefix.length, name.length)
  while (shared && prefix.slice(-shared).join('') !== name.slice(0, shared).join('')) shared--
  return [...prefix, ...name.slice(shared)].join('')
}

const inside = (dir: string, file: string) => !relative(dir, file).startsWith(`..${sep}`)

/** `roots` bound the search: nothing outside them, or in `node_modules`, is opened. */
export function componentResolver(roots: string[]) {
  const nuxtCache = new Map<string, Map<string, string>>()
  const allowed = (file: string) => existsSync(file) && !file.includes(`${sep}node_modules${sep}`) && roots.some(root => inside(root, file))

  function nuxtComponents(from: string): Map<string, string> {
    let root = dirname(from)
    while (!['ts', 'js', 'mjs'].some(ext => existsSync(join(root, `nuxt.config.${ext}`)))) {
      if (dirname(root) === root) return new Map()
      root = dirname(root)
    }
    let found = nuxtCache.get(root)
    if (found) return found
    found = new Map()
    for (const dir of [join(root, 'components'), join(root, 'app/components')]) {
      if (!existsSync(dir)) continue
      for (const path of readdirSync(dir, { recursive: true, encoding: 'utf8' })) {
        if (path.endsWith('.vue') && !path.includes('node_modules')) found.set(nuxtName(path.split(sep).join('/')), join(dir, path))
      }
    }
    nuxtCache.set(root, found)
    return found
  }

  /** `from` is the absolute path of the file that `sfc` was read from. */
  return (from: string, sfc: Sfc) => {
    const imports = new Map<string, string>()
    for (const block of sfc.scripts) {
      for (const [, local, path] of block.text.matchAll(IMPORT)) imports.set(pascal(local!), resolve(dirname(from), path!))
    }
    return (tag: string): string | undefined => {
      const file = imports.get(tag) ?? nuxtComponents(from).get(tag.replace(/^Lazy(?=[A-Z])/, ''))
      return file && allowed(file) ? realpathSync(file) : undefined
    }
  }
}
