import { normalize } from './format.ts'

/** true si todas las palabras buscadas aparecen en el texto, en cualquier orden. */
export function matchesQuery(text: string, query: string): boolean {
  const haystack = normalize(text)
  return normalize(query).split(/\s+/).every((word) => haystack.includes(word))
}
