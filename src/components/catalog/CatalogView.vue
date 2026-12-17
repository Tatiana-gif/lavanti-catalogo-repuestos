<script setup lang="ts">
import { onMounted, ref } from 'vue'
import { useCatalogFilter } from '../../composables/useCatalogFilter'
import { useProducts } from '../../composables/useProducts'
import LoadState from '../layout/LoadState.vue'
import CatalogFilters from './CatalogFilters.vue'
import ProductCard from './ProductCard.vue'

const { products, categories, loading, error, load } = useProducts()
const { query, category, visible, clear } = useCatalogFilter(products)

// Las tarjetas entran escalonadas solo la primera vez.
const intro = ref(true)
onMounted(() => setTimeout(() => (intro.value = false), 1500))
</script>

<template>
  <section aria-labelledby="catalog-title">
    <h1 id="catalog-title" class="text-3xl font-extrabold tracking-tight sm:text-4xl">Catálogo</h1>
    <p class="mt-1 text-muted">Repuestos para lavadoras y secadoras industriales.</p>

    <CatalogFilters v-model:query="query" v-model:category="category" :categories="categories" class="mt-6" />

    <LoadState :loading="loading" :error="error" @retry="load">
      <p class="mt-4 text-sm text-muted" aria-live="polite">{{ visible.length }} {{ visible.length === 1 ? 'repuesto' : 'repuestos' }}</p>
      <ul v-if="visible.length" class="mt-3 grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
        <li v-for="(p, i) in visible" :key="p.id" :class="{ rise: intro }" :style="{ '--i': i }"><ProductCard :product="p" /></li>
      </ul>
      <div v-else class="leaf-card mt-3 border border-dashed border-line p-10 text-center">
        <p class="font-bold text-title">No encontramos repuestos con esa búsqueda</p>
        <button type="button" class="btn btn-ghost mt-3" @click="clear">Limpiar filtros</button>
      </div>
    </LoadState>
  </section>
</template>
