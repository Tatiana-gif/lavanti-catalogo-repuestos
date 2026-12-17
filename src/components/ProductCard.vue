<script setup lang="ts">
import { computed } from 'vue'
import type { Product } from '../types'
import CategoryIcon from './CategoryIcon.vue'

const props = defineProps<{ product: Product }>()

const price = new Intl.NumberFormat('es-CO', { style: 'currency', currency: 'COP', maximumFractionDigits: 0 })

const status = computed(() => {
  const { stock, min_stock } = props.product
  if (stock === 0) return { label: 'Agotado', tone: 'text-out bg-out/10' }
  if (stock <= min_stock) return { label: `Stock bajo: ${stock}`, tone: 'text-warn bg-warn/10' }
  return { label: `${stock} disponibles`, tone: 'text-ok bg-ok/10' }
})
</script>

<template>
  <article class="flex h-full flex-col overflow-hidden rounded-2xl border border-line bg-surface shadow-sm transition duration-200 hover:shadow-lg motion-safe:hover:-translate-y-0.5">
    <div class="relative grid h-32 place-items-center bg-linear-to-br from-accent/15 to-accent/5 text-accent">
      <CategoryIcon :category="product.category" class="size-16" />
      <p class="absolute top-3 right-3 rounded-full bg-surface px-1">
        <span class="block rounded-full px-2 py-1 text-xs font-semibold" :class="status.tone">{{ status.label }}</span>
      </p>
    </div>
    <div class="flex flex-1 flex-col gap-2 p-5">
      <p class="text-xs font-semibold tracking-wide text-muted uppercase">{{ product.category }} · {{ product.brand }}</p>
      <h2 class="text-lg leading-snug font-semibold">{{ product.name }}</h2>
      <p class="text-sm text-muted">Para {{ product.compatibility }}</p>
      <div class="mt-auto flex items-end justify-between gap-2 border-t border-line pt-3">
        <p class="text-2xl font-bold tracking-tight tabular-nums">{{ price.format(product.price_cop) }}</p>
        <p class="text-xs text-muted">Ref. {{ product.sku }}</p>
      </div>
    </div>
  </article>
</template>
