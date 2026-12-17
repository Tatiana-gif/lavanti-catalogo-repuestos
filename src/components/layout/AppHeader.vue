<script setup lang="ts">
import { useTheme } from '../../composables/useTheme'

const { dark, toggle } = useTheme()
</script>

<template>
  <header class="sticky top-0 z-10 border-b border-line bg-surface">
    <div class="mx-auto flex max-w-6xl items-center justify-between px-4 py-2 sm:px-6">
      <p class="text-lg font-bold tracking-tight">Lavanti <span class="text-accent">Repuestos</span></p>
      <button type="button" role="switch" :aria-checked="dark" aria-label="Modo oscuro" title="Modo oscuro" @click="toggle"
        class="grid size-11 cursor-pointer place-items-center rounded-full border border-line hover:border-accent">
        <svg viewBox="0 0 24 24" class="size-5" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
          <path v-if="dark" d="M12 8a4 4 0 1 0 0 8 4 4 0 0 0 0-8ZM12 2v2M12 20v2M2 12h2M20 12h2M5 5l1.5 1.5M17.5 17.5 19 19M19 5l-1.5 1.5M6.5 17.5 5 19" />
          <path v-else d="M21 13A9 9 0 1 1 11 3a7 7 0 0 0 10 10Z" />
        </svg>
      </button>
    </div>
  </header>
</template>
