<script setup lang="ts">
import { ref, watch } from 'vue'
import { categoryIcon, type Product } from '../../types/product'

const props = defineProps<{ product: Product }>()
const failed = ref(!props.product.image_url)
watch(() => props.product.image_url, (url) => (failed.value = !url))
</script>

<template>
  <div class="relative aspect-4/3 overflow-hidden bg-lila">
    <img v-if="!failed" :src="product.image_url!" :alt="product.name" width="960" height="720" loading="lazy" decoding="async"
      class="size-full object-cover" @error="failed = true" />
    <div v-else role="img" :aria-label="product.name" class="grid size-full place-items-center bg-[#ede7fe]">
      <img :src="categoryIcon(product.category.slug)" alt="" width="64" height="64" class="size-1/2 max-w-20" />
    </div>
  </div>
</template>
