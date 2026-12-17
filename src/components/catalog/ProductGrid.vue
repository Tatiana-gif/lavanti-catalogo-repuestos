<script setup lang="ts">
import ProductCard from './ProductCard.vue'
import type { Product } from '../../types/product'

defineProps<{ products: Product[] }>()
defineEmits<{ clear: []; move: [product: Product] }>()
</script>

<template>
  <p class="text-sm text-muted" aria-live="polite">{{ products.length }} {{ products.length === 1 ? 'repuesto' : 'repuestos' }}</p>

  <ul v-if="products.length" class="mt-3 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
    <li v-for="p in products" :key="p.id"><ProductCard :product="p" @move="$emit('move', p)" /></li>
  </ul>
  <div v-else class="mt-3 rounded-2xl border border-dashed border-line p-10 text-center">
    <p class="font-semibold">No encontramos repuestos con esa búsqueda</p>
    <button type="button" class="mt-3 min-h-11 cursor-pointer px-4 font-semibold text-accent underline" @click="$emit('clear')">Limpiar filtros</button>
  </div>
</template>
