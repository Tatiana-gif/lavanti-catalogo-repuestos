<script setup lang="ts">
import { shallowRef } from 'vue'
import type { Product } from './types/product'
import CatalogFilters from './components/catalog/CatalogFilters.vue'
import ProductGrid from './components/catalog/ProductGrid.vue'
import StockDialog from './components/stock/StockDialog.vue'
import AppHeader from './components/layout/AppHeader.vue'
import ChatWidget from './components/chat/ChatWidget.vue'
import { useCatalogFilter } from './composables/useCatalogFilter'
import { useProducts } from './composables/useProducts'

const { products, loading, error, load, setStock } = useProducts()
const selected = shallowRef<Product | null>(null)
const { query, category, visible, clear } = useCatalogFilter(products)
</script>

<template>
  <AppHeader />
  <main class="mx-auto max-w-6xl px-4 pt-8 pb-24 sm:px-6">
    <h1 class="text-3xl font-bold tracking-tight sm:text-5xl">Repuestos para tu moto</h1>
    <p class="mt-3 max-w-prose text-muted">Consulta referencias, precios y disponibilidad. Datos de ejemplo.</p>
    <CatalogFilters v-model:query="query" v-model:category="category" class="mt-6" />
    <section class="mt-6" aria-label="Resultados">
      <p v-if="loading" role="status" class="text-muted">Cargando catálogo…</p>
      <div v-else-if="error" role="alert" class="rounded-2xl border border-line p-8 text-center">
        <p class="font-semibold">{{ error }}</p>
        <button type="button" class="mt-3 min-h-11 cursor-pointer px-4 font-semibold text-accent underline" @click="load">Reintentar</button>
      </div>
      <ProductGrid v-else :products="visible" @clear="clear" @move="selected = $event" />
    </section>
  </main>
  <ChatWidget />
  <StockDialog v-if="selected" :product="selected" @close="selected = null" @saved="setStock(selected.id, $event)" />
</template>
