<script setup lang="ts">
import { computed } from 'vue'
import { stockStatus } from '../../lib/stock'
import type { Product } from '../../types/product'
import ProductImage from '../catalog/ProductImage.vue'
import StockBar from './StockBar.vue'

const props = defineProps<{ product: Product }>()
defineEmits<{ move: [] }>()
const status = computed(() => stockStatus(props.product))
</script>

<template>
  <article class="leaf-card grid grid-cols-[4.5rem_1fr] items-center gap-x-4 gap-y-3 border border-line bg-surface p-3 sm:grid-cols-[4.5rem_minmax(0,1.4fr)_minmax(0,1fr)_auto]">
    <ProductImage :product="product" class="leaf-btn w-18" />
    <div class="min-w-0">
      <p class="text-xs font-bold text-muted">{{ product.sku }} · {{ product.category.name }}</p>
      <h3 class="font-bold text-balance">{{ product.name }}</h3>
    </div>
    <div class="col-span-2 sm:col-span-1">
      <div class="mb-1.5 flex items-center justify-between gap-2 text-xs">
        <span class="leaf-btn px-2 py-0.5 font-bold" :class="status.tone">{{ status.label }}</span>
        <span class="text-muted tabular-nums">mín. {{ product.min_stock }}</span>
      </div>
      <StockBar :product="product" />
    </div>
    <button type="button" class="btn btn-ghost col-span-2 sm:col-span-1" :aria-label="`Mover stock de ${product.name}`" @click="$emit('move')">
      Mover stock <span class="arrow" aria-hidden="true">→</span>
    </button>
  </article>
</template>
