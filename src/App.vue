<script setup lang="ts">
import { computed, ref } from 'vue'
import ProductCard from './components/ProductCard.vue'
import { CATEGORIES, type Category, type Product } from './types'

// Datos temporales para revisar el diseño; en la etapa 2 vienen de Supabase.
const products: Product[] = [
  { id: 1, sku: 'FRE-001', name: 'Pastillas de freno delanteras', brand: 'Brembo', category: 'Frenos', compatibility: 'Bajaj Pulsar NS 200', price_cop: 95000, stock: 24, min_stock: 5 },
  { id: 2, sku: 'MOT-001', name: 'Filtro de aceite', brand: 'Bajaj', category: 'Motor', compatibility: 'Bajaj Pulsar NS 200', price_cop: 18000, stock: 45, min_stock: 10 },
  { id: 3, sku: 'TRA-002', name: 'Cadena reforzada 428', brand: 'DID', category: 'Transmisión', compatibility: 'Suzuki GN 125', price_cop: 79000, stock: 2, min_stock: 5 },
  { id: 4, sku: 'ELE-003', name: 'Bombillo LED para farola', brand: 'Philips', category: 'Eléctrico', compatibility: 'motos con base H4', price_cop: 89000, stock: 0, min_stock: 5 },
  { id: 5, sku: 'SUS-001', name: 'Amortiguadores traseros (par)', brand: 'YSS', category: 'Suspensión', compatibility: 'Suzuki GN 125', price_cop: 320000, stock: 7, min_stock: 2 },
  { id: 6, sku: 'LLA-001', name: 'Llanta trasera 130/70-17', brand: 'Michelin', category: 'Llantas y neumáticos', compatibility: 'Bajaj Pulsar NS 200', price_cop: 320000, stock: 9, min_stock: 3 },
]

const query = ref('')
const category = ref<Category | null>(null)

// Ignora tildes y mayúsculas al buscar.
const plain = (s: string) => s.normalize('NFD').replace(/\p{Diacritic}/gu, '').toLowerCase()

const visible = computed(() => {
  const q = plain(query.value.trim())
  return products.filter((p) =>
    (!category.value || p.category === category.value) &&
    plain(`${p.name} ${p.sku} ${p.brand} ${p.compatibility}`).includes(q))
})

const filters = [null, ...CATEGORIES]
</script>

<template>
  <header class="sticky top-0 z-10 border-b border-line bg-surface">
    <div class="mx-auto max-w-6xl px-4 py-4 sm:px-6">
      <p class="text-lg font-bold tracking-tight">Lavanti <span class="text-accent">Moto</span></p>
    </div>
  </header>

  <main class="mx-auto max-w-6xl px-4 py-8 sm:px-6">
    <h1 class="text-3xl font-bold tracking-tight sm:text-5xl">Repuestos para tu moto</h1>
    <p class="mt-3 max-w-prose text-muted">Consulta referencias, precios y disponibilidad. Datos de ejemplo.</p>

    <label for="search" class="mt-6 block text-sm font-semibold">Buscar repuesto</label>
    <input id="search" v-model="query" type="search" placeholder="Ej.: filtro, Pulsar, FRE-001"
      class="mt-2 w-full max-w-md rounded-xl border border-line bg-surface px-4 py-3" />

    <div role="group" aria-label="Filtrar por categoría" class="mt-4 flex flex-wrap gap-2">
      <button v-for="c in filters" :key="c ?? 'todas'" type="button" :aria-pressed="category === c" @click="category = c"
        class="min-h-11 cursor-pointer rounded-full border px-4 text-sm font-medium"
        :class="category === c ? 'border-accent bg-accent text-on-accent' : 'border-line bg-surface'">
        {{ c ?? 'Todas' }}
      </button>
    </div>

    <p class="mt-6 text-sm text-muted" aria-live="polite">{{ visible.length }} {{ visible.length === 1 ? 'repuesto' : 'repuestos' }}</p>

    <ul v-if="visible.length" class="mt-3 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
      <li v-for="p in visible" :key="p.id"><ProductCard :product="p" /></li>
    </ul>
    <div v-else class="mt-3 rounded-2xl border border-dashed border-line p-10 text-center">
      <p class="font-semibold">No encontramos repuestos con esa búsqueda</p>
      <button type="button" class="mt-3 min-h-11 cursor-pointer px-4 font-semibold text-accent underline" @click="query = ''; category = null">Limpiar filtros</button>
    </div>
  </main>
</template>
