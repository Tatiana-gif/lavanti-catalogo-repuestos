<script setup lang="ts">
import { computed } from 'vue'
import { stockLevel } from '../../lib/stock'
import type { Product } from '../../types/product'

/** Nivel de stock frente al mínimo. La marca vertical es el mínimo. */
const props = defineProps<{ product: Product }>()
const scale = computed(() => Math.max(props.product.min_stock * 2, props.product.stock, 1))
const fill = computed(() => `${(props.product.stock / scale.value) * 100}%`)
const mark = computed(() => `${(props.product.min_stock / scale.value) * 100}%`)
const color = computed(() => ({ ok: 'bg-ok', low: 'bg-warn', out: 'bg-out' })[stockLevel(props.product)])
</script>

<template>
  <div class="relative h-2.5 w-full overflow-visible rounded-full bg-alt" aria-hidden="true">
    <div class="h-full rounded-full transition-[width] duration-600 ease-(--ease)" :class="color" :style="{ width: fill }" />
    <div class="absolute -top-1 h-4.5 w-0.5 bg-title" :style="{ left: mark }" />
  </div>
</template>
