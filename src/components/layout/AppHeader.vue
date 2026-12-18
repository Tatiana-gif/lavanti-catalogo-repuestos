<script setup lang="ts">
import { useTheme } from '../../composables/useTheme'
import AppNav from './AppNav.vue'

const { dark, toggle } = useTheme()
</script>

<template>
  <header class="sticky top-0 z-30 bg-black pt-[env(safe-area-inset-top)] text-white">
    <div class="safe-x mx-auto flex h-16 max-w-7xl items-center gap-4 md:gap-6">
      <p class="truncate text-lg font-extrabold tracking-tight">Lavanti <span class="text-[#a58bfa]">Repuestos</span></p>
      <AppNav variant="top" class="hidden h-full md:flex" />
      <button type="button" role="switch" :aria-checked="dark" aria-label="Modo oscuro" title="Modo oscuro" @click="toggle"
        class="ml-auto grid size-11 cursor-pointer place-items-center rounded-full text-[#c9c9d1] transition-colors duration-250 hover:bg-white/10 hover:text-white">
        <svg viewBox="0 0 24 24" class="size-5" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
          <path v-if="dark" d="M12 8a4 4 0 1 0 0 8 4 4 0 0 0 0-8ZM12 2v2M12 20v2M2 12h2M20 12h2M5 5l1.5 1.5M17.5 17.5 19 19M19 5l-1.5 1.5M6.5 17.5 5 19" />
          <path v-else d="M21 13A9 9 0 1 1 11 3a7 7 0 0 0 10 10Z" />
        </svg>
      </button>
    </div>
  </header>
</template>
