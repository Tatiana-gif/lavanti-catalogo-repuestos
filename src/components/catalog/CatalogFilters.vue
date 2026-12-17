<script setup lang="ts">
import type { Category } from '../../types/product'
import CategoryChip from './CategoryChip.vue'

defineProps<{ categories: Category[] }>()
const query = defineModel<string>('query', { required: true })
const category = defineModel<string | null>('category', { required: true })
</script>

<template>
  <div>
    <label for="search" class="block text-sm font-bold text-title">Buscar repuesto</label>
    <input id="search" v-model="query" type="search" autocomplete="off" placeholder="Ej.: bomba, secadora, MOT-003"
      class="leaf-btn mt-2 min-h-12 w-full max-w-lg border border-line bg-surface px-4" />

    <div role="group" aria-label="Filtrar por categoría" class="mt-4 flex gap-2 overflow-x-auto pb-2 sm:flex-wrap sm:overflow-visible">
      <button type="button" :aria-pressed="category === null" @click="category = null"
        class="leaf-btn min-h-11 shrink-0 hover-chip cursor-pointer border px-4 text-sm font-semibold"
        :class="category === null ? 'border-accent-btn bg-accent-btn text-on-accent' : 'border-line bg-surface text-title'">
        Todas
      </button>
      <button v-for="c in categories" :key="c.slug" type="button" :aria-pressed="category === c.slug" @click="category = c.slug"
        class="leaf-btn flex min-h-11 shrink-0 hover-chip cursor-pointer items-center gap-2 border py-1 pr-4 pl-1.5 text-sm font-semibold"
        :class="category === c.slug ? 'border-accent-btn bg-accent-btn text-on-accent' : 'border-line bg-surface text-title'">
        <CategoryChip :slug="c.slug" />{{ c.name }}
      </button>
    </div>
  </div>
</template>
