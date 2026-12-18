<script setup lang="ts">
import { useView, type View } from '../../composables/useView'
import NavIcon from './NavIcon.vue'

defineProps<{ variant: 'top' | 'bottom' }>()

const { view, go } = useView()
const views: { id: View; label: string }[] = [
  { id: 'catalogo', label: 'Catálogo' },
  { id: 'inventario', label: 'Inventario' },
]
</script>

<template>
  <nav v-if="variant === 'top'" aria-label="Secciones" class="flex items-stretch gap-1">
    <a v-for="v in views" :key="v.id" :href="`#${v.id}`" :aria-current="view === v.id ? 'page' : undefined" @click.prevent="go(v.id)"
      class="flex min-h-11 items-center gap-2 border-b-2 px-3 text-sm font-semibold transition-colors duration-250 hover:bg-white/10"
      :class="view === v.id ? 'border-[#8c68f6] text-white' : 'border-transparent text-[#c9c9d1] hover:text-white'">
      <NavIcon :name="v.id" class="size-5" />{{ v.label }}
    </a>
  </nav>

  <nav v-else aria-label="Secciones"
    class="fixed inset-x-0 bottom-0 z-30 safe-x grid grid-cols-2 border-t border-line bg-surface pb-[env(safe-area-inset-bottom)]">
    <a v-for="v in views" :key="v.id" :href="`#${v.id}`" :aria-current="view === v.id ? 'page' : undefined" @click.prevent="go(v.id)"
      class="flex min-h-16 flex-col items-center justify-center gap-1 text-xs font-semibold transition-colors duration-250 hover:text-accent-strong"
      :class="view === v.id ? 'text-accent-strong' : 'text-muted'">
      <NavIcon :name="v.id" class="size-6" />{{ v.label }}
    </a>
  </nav>
</template>
