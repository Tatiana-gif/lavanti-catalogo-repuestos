<script setup lang="ts">
import CatalogFilters from './components/catalog/CatalogFilters.vue'
import ProductGrid from './components/catalog/ProductGrid.vue'
import AppHeader from './components/layout/AppHeader.vue'
import { useCatalogFilter } from './composables/useCatalogFilter'
import { sampleProducts } from './data/sampleProducts'

const { query, category, visible, clear } = useCatalogFilter(sampleProducts)
</script>

<template>
  <AppHeader />
  <main class="mx-auto max-w-6xl px-4 py-8 sm:px-6">
    <h1 class="text-3xl font-bold tracking-tight sm:text-5xl">Repuestos para tu moto</h1>
    <p class="mt-3 max-w-prose text-muted">Consulta referencias, precios y disponibilidad. Datos de ejemplo.</p>
    <CatalogFilters v-model:query="query" v-model:category="category" class="mt-6" />
    <section class="mt-6" aria-label="Resultados">
      <ProductGrid :products="visible" @clear="clear" />
    </section>
  </main>
</template>
