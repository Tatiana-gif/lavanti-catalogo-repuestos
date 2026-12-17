<script setup lang="ts">
import { CATEGORIES, type Category } from '../../types/product'

const query = defineModel<string>('query', { required: true })
const category = defineModel<Category | null>('category', { required: true })

const options = [null, ...CATEGORIES]
</script>

<template>
  <div>
    <label for="search" class="block text-sm font-semibold">Buscar repuesto</label>
    <input id="search" v-model="query" type="search" placeholder="Ej.: filtro, Pulsar, FRE-001"
      class="mt-2 w-full max-w-md rounded-xl border border-line bg-surface px-4 py-3" />

    <div role="group" aria-label="Filtrar por categoría" class="mt-4 flex flex-wrap gap-2">
      <button v-for="c in options" :key="c ?? 'todas'" type="button" :aria-pressed="category === c" @click="category = c"
        class="min-h-11 cursor-pointer rounded-full border px-4 text-sm font-medium"
        :class="category === c ? 'border-accent bg-accent text-on-accent' : 'border-line bg-surface'">
        {{ c ?? 'Todas' }}
      </button>
    </div>
  </div>
</template>
