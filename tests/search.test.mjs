import { test } from 'node:test'
import assert from 'node:assert/strict'
import { matchesQuery } from '../src/lib/search.ts'

const text = 'Filtro de aceite MOT-001 Bajaj Bajaj Pulsar NS 200'

test('acepta varias palabras en cualquier orden, sin tildes ni mayúsculas', () => {
  for (const q of ['', '   ', 'filtro pulsar', 'PULSAR  filtro', 'fíltro', 'mot-001']) assert.ok(matchesQuery(text, q), q)
})

test('exige que aparezcan todas las palabras', () => {
  assert.equal(matchesQuery(text, 'filtro yamaha'), false)
})
