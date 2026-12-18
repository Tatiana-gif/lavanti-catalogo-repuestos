<script setup lang="ts">
import { computed } from 'vue'
import { formatPrice } from '../../lib/format'
import { stockStatus } from '../../lib/stock'
import type { Product } from '../../types/product'
import ProductImage from './ProductImage.vue'

const props = defineProps<{ product: Product }>()
const status = computed(() => stockStatus(props.product))
</script>

<template>
  <article class="group leaf-card relative isolate flex h-full overflow-hidden border border-line bg-surface shadow-(--shadow) max-sm:items-start sm:flex-col">
    <!-- Círculo lila que crece desde la foto; solo con mouse. -->
    <span aria-hidden="true"
      class="pointer-events-none absolute top-[32%] left-1/2 -z-10 size-24 -translate-1/2 scale-0 rounded-full bg-lila transition-transform duration-600 ease-(--ease) [@media(hover:hover)]:group-hover:scale-[9]" />
    <div class="shrink-0 p-3 max-sm:w-[38%] max-sm:max-w-36 max-sm:pr-2 sm:pb-0">
      <ProductImage :product="product"
        class="leaf-card transition-transform duration-600 ease-(--ease) [@media(hover:hover)]:group-hover:-translate-y-1.5 [@media(hover:hover)]:group-hover:scale-[1.03]" />
    </div>
    <div class="flex min-w-0 flex-1 flex-col gap-1.5 p-4 max-sm:py-3 max-sm:pr-3 max-sm:pl-1">
      <p class="text-xs font-bold tracking-wide text-muted">{{ product.sku }} · {{ product.category.name }}</p>
      <h2 class="text-base leading-snug font-bold hyphens-auto sm:text-lg">{{ product.name }}</h2>
      <p class="text-sm text-muted">{{ product.compatibility }}</p>
      <div class="mt-auto flex flex-wrap items-center justify-between gap-2 pt-2">
        <p class="text-base font-extrabold whitespace-nowrap text-title tabular-nums sm:text-lg">{{ formatPrice(product.price_cop) }}</p>
        <p class="leaf-btn px-2.5 py-1 text-xs font-bold" :class="status.tone">{{ status.label }}</p>
      </div>
    </div>
  </article>
</template>
