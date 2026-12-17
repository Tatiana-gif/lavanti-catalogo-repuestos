<script setup lang="ts">
defineProps<{ loading: boolean; error: string }>()
defineEmits<{ retry: [] }>()
</script>

<template>
  <p v-if="loading" role="status" class="mt-6 text-muted">Cargando…</p>
  <div v-else-if="error" role="alert" class="leaf-card mt-6 border border-line bg-surface p-8 text-center">
    <p class="font-bold text-title">{{ error }}</p>
    <button type="button" class="btn btn-ghost mt-3" @click="$emit('retry')">Reintentar</button>
  </div>
  <slot v-else />
</template>
