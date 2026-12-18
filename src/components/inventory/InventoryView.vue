<script setup lang="ts">
import { computed, onMounted, ref, shallowRef } from 'vue'
import { useMovements } from '../../composables/useMovements'
import { useProducts } from '../../composables/useProducts'
import { stockLevel } from '../../lib/stock'
import type { Product } from '../../types/product'
import LoadState from '../layout/LoadState.vue'
import StockDialog from '../stock/StockDialog.vue'
import FlowLines from './FlowLines.vue'
import InventoryRow from './InventoryRow.vue'
import MovementList from './MovementList.vue'

const { products, loading, error, load, setStock } = useProducts()
const { movements, error: movesError, load: loadMovements } = useMovements()
const onlyLow = ref(false)
const selected = shallowRef<Product | null>(null)

const summary = computed(() => [
  { label: 'Referencias', value: products.value.length },
  { label: 'Unidades totales', value: products.value.reduce((sum, p) => sum + p.stock, 0) },
  { label: 'Stock bajo', value: products.value.filter((p) => stockLevel(p) === 'low').length, tone: 'text-warn' },
  { label: 'Agotados', value: products.value.filter((p) => stockLevel(p) === 'out').length, tone: 'text-out' },
])
const rows = computed(() => (onlyLow.value ? products.value.filter((p) => stockLevel(p) !== 'ok') : products.value))

function saved(product: Product, stock: number) {
  setStock(product.id, stock)
  void loadMovements()
}

onMounted(loadMovements)
</script>

<template>
  <section aria-labelledby="inventory-title">
    <div class="hero-dark leaf-win overflow-hidden">
      <div class="px-5 pt-5 sm:px-8 sm:pt-8">
        <h1 id="inventory-title" class="text-3xl font-extrabold tracking-tight sm:text-4xl">Inventario</h1>
        <p class="mt-1 max-w-prose text-[#c9c9d1]">Revisa niveles frente al mínimo y registra salidas o ajustes.</p>
      </div>
      <FlowLines class="h-20 sm:h-24" />
    </div>

    <LoadState :loading="loading" :error="error" @retry="load">
      <dl class="mt-4 grid grid-cols-2 gap-3 lg:grid-cols-4">
        <div v-for="s in summary" :key="s.label" class="leaf-card min-w-0 border border-line bg-surface p-3.5 sm:p-4">
          <dt class="text-sm font-semibold text-muted">{{ s.label }}</dt>
          <dd class="mt-1 text-2xl font-extrabold text-title tabular-nums sm:text-3xl" :class="s.tone">{{ s.value }}</dd>
        </div>
      </dl>

      <div class="mt-6 grid grid-cols-[minmax(0,1fr)] gap-6 xl:grid-cols-[minmax(0,1fr)_20rem]">
        <div>
          <div class="flex flex-wrap items-center justify-between gap-3">
            <h2 class="text-xl font-extrabold">Productos</h2>
            <label class="flex min-h-11 cursor-pointer items-center gap-3 text-sm font-semibold text-title">
              <input v-model="onlyLow" type="checkbox" class="size-5 accent-[#7a52f0]" />
              Solo stock bajo o agotado
            </label>
          </div>
          <p class="sr-only" aria-live="polite">{{ rows.length }} productos</p>
          <ul class="mt-3 space-y-3">
            <li v-for="p in rows" :key="p.id"><InventoryRow :product="p" @move="selected = p" /></li>
          </ul>
        </div>
        <MovementList :movements="movements" :error="movesError" class="self-start" />
      </div>
    </LoadState>

    <StockDialog v-if="selected" :product="selected" @close="selected = null" @saved="saved(selected, $event)" />
  </section>
</template>
