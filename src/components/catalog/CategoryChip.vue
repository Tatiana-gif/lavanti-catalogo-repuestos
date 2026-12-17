<script setup lang="ts">
import { categoryIcon } from '../../types/product'

/** Ícono de categoría sobre una ficha clara, para que se vea también en modo oscuro. */
defineProps<{ slug: string; size?: 'sm' | 'md' }>()
</script>

<template>
  <span class="grid shrink-0 place-items-center rounded-full bg-[#ede7fe]" :class="size === 'md' ? 'size-10' : 'size-7'" aria-hidden="true">
    <img :src="categoryIcon(slug)" alt="" width="24" height="24" :class="size === 'md' ? 'size-7' : 'size-5'" />
  </span>
</template>
