// Prueba la función del chatbot sin llamar a Gemini ni a Supabase.
import { test, beforeEach, mock } from 'node:test'
import assert from 'node:assert/strict'
import { POST } from '../api/chat.ts'

const ask = (messages) => POST(new Request('http://x/api/chat', { method: 'POST', body: JSON.stringify({ messages }) }))
const question = [{ role: 'user', text: '¿Precio de AGU-002?' }]

beforeEach(() => {
  Object.assign(process.env, { GEMINI_API_KEY: 'clave-falsa', VITE_SUPABASE_URL: 'http://db.test', VITE_SUPABASE_PUBLISHABLE_KEY: 'pub' })
  mock.restoreAll()
  mock.method(console, 'error', () => {})
})

test('rechaza preguntas vacías, largas o con formato inválido', async () => {
  for (const bad of [[], [{ role: 'user', text: ' ' }], [{ role: 'user', text: 'a'.repeat(501) }], [{ role: 'system', text: 'x' }]]) {
    assert.equal((await ask(bad)).status, 400)
  }
})

test('envía el catálogo a Gemini con la clave en la cabecera y no la devuelve', async () => {
  const fetch = mock.method(globalThis, 'fetch', async (url) =>
    String(url).startsWith('http://db.test')
      ? Response.json([{ sku: 'AGU-002' }])
      : Response.json({ candidates: [{ content: { parts: [{ text: 'Cuesta $95.000' }] } }] }))
  const body = await (await ask(question)).text()
  const [url, init] = fetch.mock.calls[1].arguments
  assert.deepEqual(JSON.parse(body), { reply: 'Cuesta $95.000' })
  assert.ok(!String(url).includes('clave-falsa') && !body.includes('clave-falsa'))
  assert.equal(init.headers['x-goog-api-key'], 'clave-falsa')
  assert.match(init.body, /AGU-002/)
})

test('avisa si falta la clave o si Gemini falla', async () => {
  mock.method(globalThis, 'fetch', async (url) =>
    String(url).startsWith('http://db.test') ? Response.json([]) : new Response('x', { status: 429 }))
  assert.equal((await ask(question)).status, 429)
  delete process.env.GEMINI_API_KEY
  assert.equal((await ask(question)).status, 503)
})

test('usa el modelo de respaldo si el principal está saturado', async () => {
  mock.method(console, 'warn', () => {})
  const fetch = mock.method(globalThis, 'fetch', async (url) => {
    if (String(url).startsWith('http://db.test')) return Response.json([])
    if (String(url).includes('flash-lite')) return Response.json({ candidates: [{ content: { parts: [{ text: 'ok' }] } }] })
    return new Response('saturado', { status: 503 })
  })
  assert.deepEqual(await (await ask(question)).json(), { reply: 'ok' })
  assert.equal(fetch.mock.callCount(), 3)
})
