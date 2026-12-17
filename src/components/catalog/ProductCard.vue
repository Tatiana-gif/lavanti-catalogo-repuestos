<script setup lang="ts">
import { computed } from 'vue'
import type { Product } from '../../types/product'
import CategoryIcon from './CategoryIcon.vue'
import { formatPrice } from '../../lib/format'
import { stockStatus } from '../../lib/stock'

const props = defineProps<{ product: Product }>()
defineEmits<{ move: [] }>()

const status = computed(() => stockStatus(props.product))
</script>

<template>
  <article class="flex h-full flex-col overflow-hidden rounded-2xl border-2 border-accent/50 bg-surface shadow-sm transition duration-200 hover:border-accent hover:shadow-lg motion-safe:hover:-translate-y-0.5">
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
        <p class="text-2xl font-bold tracking-tight tabular-nums">{{ formatPrice(product.price_cop) }}</p>
        <p class="text-xs text-muted">Ref. {{ product.sku }}</p>
      </div>
      <button type="button" class="min-h-11 cursor-pointer rounded-full bg-blue-200 text-sm font-semibold text-blue-950 transition duration-200 hover:bg-blue-900 hover:text-white hover:shadow-md motion-safe:hover:-translate-y-0.5 motion-safe:active:translate-y-0" :aria-label="`Mover stock de ${product.name}`" @click="$emit('move')">Mover stock</button>
    </div>
  </article>
</template>
