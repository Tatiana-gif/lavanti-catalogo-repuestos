// Prueba las migraciones en un Postgres local (PGlite). No toca Supabase.
import { test, before } from 'node:test'
import assert from 'node:assert/strict'
import { readdirSync, readFileSync } from 'node:fs'
import { PGlite } from '@electric-sql/pglite'

const db = new PGlite()
const dir = new URL('../supabase/migrations/', import.meta.url)
const rows = async (sql) => (await db.query(sql)).rows
const TEST_PRODUCT = "(select id from products where sku = 'MOT-002')"
const move = (type, qty, id = TEST_PRODUCT) => rows(`select register_stock_movement(${id}, '${type}', ${qty}) as stock`)

before(async () => {
  // Imita los permisos amplios que Supabase da por defecto.
  await db.exec(`create role anon; create role authenticated;
    grant usage on schema public to anon, authenticated;
    alter default privileges in schema public grant all on tables to anon, authenticated;
    alter default privileges in schema public grant execute on functions to anon, authenticated;`)
  for (const file of readdirSync(dir).sort()) await db.exec(readFileSync(new URL(file, dir), 'utf8'))
})

test('datos: 16 productos, 6 categorías, 2 con stock bajo y 1 agotado', async () => {
  const [r] = await rows(`select count(*)::int as total, count(distinct category_id)::int as categorias,
    count(*) filter (where stock = 0)::int as agotados,
    count(*) filter (where stock > 0 and stock <= min_stock)::int as bajos from products`)
  assert.deepEqual(r, { total: 16, categorias: 6, agotados: 1, bajos: 2 })
})

test('RLS activo en todas las tablas', async () => {
  const off = await rows(`select relname from pg_class
    where relnamespace = 'public'::regnamespace and relkind = 'r' and not relrowsecurity`)
  assert.deepEqual(off, [])
})

test('referencia única y precio no negativo', async () => {
  const insert = (sku, price) =>
    db.query(`insert into products (category_id, sku, name, brand, price_cop) values (1, '${sku}', 'x', 'x', ${price})`)
  await assert.rejects(insert('MOT-002', 1), /unique/)
  await assert.rejects(insert('NEG-001', -1), /check/)
})

test('el público lee, pero no escribe en las tablas', async () => {
  await db.exec('set role anon')
  assert.equal((await rows('select id from products')).length, 16)
  for (const t of ['categories', 'products', 'stock_movements']) {
    for (const sql of [`insert into ${t} default values`, `update ${t} set id = default`, `delete from ${t}`, `truncate ${t} cascade`]) {
      await assert.rejects(db.query(sql), /permission denied/, sql)
    }
  }
})

test('la función valida y nunca deja stock negativo', async () => {
  assert.equal((await move('salida', 4))[0].stock, 14)
  assert.equal((await move('ajuste', 10))[0].stock, 10)
  await assert.rejects(move('salida', 11), /Stock insuficiente/)
  await assert.rejects(move('salida', 0), /al menos 1/)
  for (const bad of [-1, 10000, 'null']) await assert.rejects(move('ajuste', bad), /entre 0 y 9999/)
  await assert.rejects(move('otro', 1), /no válido/)
  await assert.rejects(move('salida', 1, 999), /no existe/)
  assert.equal((await rows('select stock from products where sku = \'MOT-002\''))[0].stock, 10)
  assert.equal((await rows('select id from stock_movements')).length, 2)
})
