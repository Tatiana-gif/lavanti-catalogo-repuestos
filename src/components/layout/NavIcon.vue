<script setup lang="ts">
defineProps<{ name: 'catalogo' | 'inventario' }>()

const paths = {
  catalogo: 'M4 4h7v7H4zM13 4h7v7h-7zM4 13h7v7H4zM13 13h7v7h-7z',
  inventario: 'M4 20V10M10 20V4M16 20v-7M22 20H2',
}
</script>

<template>
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
    <path :d="paths[name]" />
  </svg>
</template>
