import { test } from 'node:test'
import assert from 'node:assert/strict'
import { matchesQuery } from '../src/lib/search.ts'

const text = 'Bomba de drenaje AGU-001 Lavadoras con drenaje por bomba'

test('acepta varias palabras en cualquier orden, sin tildes ni mayúsculas', () => {
  for (const q of ['', '   ', 'bomba lavadoras', 'LAVADORAS  bomba', 'bómba', 'agu-001']) assert.ok(matchesQuery(text, q), q)
})

test('exige que aparezcan todas las palabras', () => {
  assert.equal(matchesQuery(text, 'secadora resistencia'), false)
})
