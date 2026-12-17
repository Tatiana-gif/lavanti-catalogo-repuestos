import { test } from 'node:test'
import assert from 'node:assert/strict'
import { validateMovement } from '../src/lib/stock.ts'

test('acepta movimientos válidos', () => {
  assert.equal(validateMovement('salida', 5, 5), '')
  assert.equal(validateMovement('ajuste', 0, 5), '')
})

test('rechaza vacíos, decimales, negativos y salidas mayores al stock', () => {
  for (const [type, qty] of [['salida', ''], ['salida', 1.5], ['ajuste', -1], ['ajuste', 10000], ['salida', 0], ['salida', 6]]) {
    assert.notEqual(validateMovement(type, qty, 5), '', `${type} ${qty}`)
  }
})
