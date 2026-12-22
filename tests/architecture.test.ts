import { expect, test } from 'vitest'

const coreFiles = import.meta.glob<string>('/src/core/**/*.ts', {
  query: '?raw',
  import: 'default',
  eager: true,
})

const importPattern = /(?:\bfrom|\bimport)\s*\(?\s*['"]([^'"]+)['"]/g

function importsOutsideCore(path: string, source: string): string[] {
  return [...source.matchAll(importPattern)]
    .map((match) => match[1])
    .filter((target) => {
      if (!target.startsWith('.')) return true
      return !new URL(target, `file://${path}`).pathname.startsWith('/src/core/')
    })
}

test('src/core n’importe rien hors de src/core', () => {
  expect(Object.keys(coreFiles)).not.toHaveLength(0)
  for (const [path, source] of Object.entries(coreFiles)) {
    expect(importsOutsideCore(path, source), path).toEqual([])
  }
})
