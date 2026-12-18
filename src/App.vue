<script setup lang="ts">
import CatalogView from './components/catalog/CatalogView.vue'
import ChatWidget from './components/chat/ChatWidget.vue'
import InventoryView from './components/inventory/InventoryView.vue'
import AppFooter from './components/layout/AppFooter.vue'
import AppHeader from './components/layout/AppHeader.vue'
import AppNav from './components/layout/AppNav.vue'
import { ref } from 'vue'
import { useView } from './composables/useView'

const { view } = useView()
const chatOpen = ref(false)
</script>

<template>
  <a href="#main" class="sr-only z-50 bg-surface p-3 focus:not-sr-only focus:fixed focus:top-2 focus:left-2">Saltar al contenido</a>
  <AppHeader />
  <!-- El espacio inferior evita que el botón del asistente tape el final del contenido. -->
  <main id="main" class="safe-x mx-auto max-w-7xl pt-6 pb-[calc(10rem+env(safe-area-inset-bottom))] sm:pt-8 md:pb-28">
    <Transition name="fade" mode="out-in">
      <CatalogView v-if="view === 'catalogo'" />
      <InventoryView v-else />
    </Transition>
    <AppFooter />
  </main>
  <ChatWidget v-model:open="chatOpen" />
  <!-- En celular, con el chat abierto, la barra inferior se oculta para no taparlo. -->
  <AppNav v-show="!chatOpen" variant="bottom" class="md:hidden" />
</template>
