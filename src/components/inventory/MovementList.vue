<script setup lang="ts">
import type { Movement } from '../../types/product'

defineProps<{ movements: Movement[]; error: string }>()
const time = new Intl.DateTimeFormat('es-CO', { dateStyle: 'short', timeStyle: 'short' })
</script>

<template>
  <section aria-labelledby="moves-title" class="leaf-card border border-line bg-surface p-5">
    <h2 id="moves-title" class="text-xl font-extrabold">Últimos movimientos</h2>
    <p v-if="error" role="alert" class="mt-3 text-sm text-out">{{ error }}</p>
    <p v-else-if="!movements.length" class="mt-3 text-sm text-muted">Aún no hay movimientos. Usa “Mover stock” para registrar uno.</p>
    <ol v-else class="mt-3 divide-y divide-line">
      <li v-for="m in movements" :key="m.id" class="flex items-center justify-between gap-3 py-2.5 text-sm">
        <div class="min-w-0">
          <p class="truncate font-semibold text-title">{{ m.product.name }}</p>
          <p class="text-xs text-muted">{{ m.product.sku }} · {{ m.type === 'salida' ? 'Salida' : 'Ajuste' }} · {{ time.format(new Date(m.created_at)) }}</p>
        </div>
        <p class="shrink-0 font-bold text-title tabular-nums">{{ m.stock_before }} → {{ m.stock_after }}</p>
      </li>
    </ol>
  </section>
</template>
