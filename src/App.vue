<script setup lang="ts">
import CatalogView from './components/catalog/CatalogView.vue'
import AppFooter from './components/layout/AppFooter.vue'
import AppHeader from './components/layout/AppHeader.vue'
import AppNav from './components/layout/AppNav.vue'
</script>

<template>
  <a href="#main" class="sr-only z-50 bg-surface p-3 focus:not-sr-only focus:fixed focus:top-2 focus:left-2">Saltar al contenido</a>
  <AppHeader />
  <main id="main" class="mx-auto max-w-7xl px-4 pt-8 pb-44 md:px-6 md:pb-28">
    <CatalogView />
    <AppFooter />
  </main>
  <AppNav variant="bottom" class="md:hidden" />
</template>
