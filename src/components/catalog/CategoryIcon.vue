<script setup lang="ts">
import type { Category } from '../../types/product'

defineProps<{ category: Category }>()

const paths: Record<Category, string> = {
  Frenos: 'M12 3a9 9 0 1 0 0 18 9 9 0 0 0 0-18Zm0 6a3 3 0 1 0 0 6 3 3 0 0 0 0-6ZM12 5.5v.01M12 18.5v.01M5.5 12h.01M18.5 12h.01',
  Motor: 'M7 9h3V6h5v3h2l2 3h2v5h-2l-2 2H9l-2-3H4v-4h3V9Zm4-3V4m-2 0h4',
  Transmisión: 'M7 8a4 4 0 1 0 0 8 4 4 0 0 0 0-8Zm10 1.5a2.5 2.5 0 1 0 0 5 2.5 2.5 0 0 0 0-5ZM7 8l10 1.5M7 16l10-1.5',
  Eléctrico: 'M13 3 5 14h6l-1 7 8-11h-6l1-7Z',
  Suspensión: 'M12 2v3M8 6h8M8 6l8 3-8 3 8 3-8 3h8M12 18v4',
  'Llantas y neumáticos': 'M12 3a9 9 0 1 0 0 18 9 9 0 0 0 0-18Zm0 4a5 5 0 1 0 0 10 5 5 0 0 0 0-10Zm0 0v10M7 12h10',
}
</script>

<template>
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
    <path :d="paths[category]" />
  </svg>
</template>
