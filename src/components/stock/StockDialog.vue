<script setup lang="ts">
import { computed, onMounted, ref, useTemplateRef } from 'vue'
import { useStockMovement } from '../../composables/useStockMovement'
import { validateMovement, type MovementType } from '../../lib/stock'
import type { Product } from '../../types/product'

const props = defineProps<{ product: Product }>()
const emit = defineEmits<{ close: []; saved: [stock: number] }>()

const dialog = useTemplateRef<HTMLDialogElement>('dialog')
const type = ref<MovementType>('salida')
const quantity = ref<number | ''>('')
const touched = ref(false)
const { saving, error, register } = useStockMovement()

const invalid = computed(() => validateMovement(type.value, quantity.value, props.product.stock))
const message = computed(() => (touched.value && invalid.value) || error.value)

async function submit() {
  touched.value = true
  if (invalid.value || quantity.value === '') return
  const stock = await register(props.product.id, type.value, quantity.value)
  if (stock === null) return
  emit('saved', stock)
  dialog.value?.close()
}

onMounted(() => dialog.value?.showModal())
</script>

<template>
  <dialog ref="dialog" aria-labelledby="stock-title" @close="emit('close')"
    class="m-auto w-[min(26rem,calc(100%-2rem))] rounded-2xl border border-line bg-surface p-6 text-text backdrop:bg-black/50">
    <h2 id="stock-title" class="text-lg font-semibold">Mover stock</h2>
    <p class="mt-1 text-sm text-muted">{{ product.name }} · Stock actual: {{ product.stock }}</p>

    <form class="mt-4" novalidate @submit.prevent="submit">
      <fieldset class="flex gap-4">
        <legend class="text-sm font-semibold">Tipo de movimiento</legend>
        <label class="flex min-h-11 items-center gap-2"><input v-model="type" type="radio" value="salida" /> Salida</label>
        <label class="flex min-h-11 items-center gap-2"><input v-model="type" type="radio" value="ajuste" /> Ajuste</label>
      </fieldset>

      <label for="quantity" class="mt-3 block text-sm font-semibold">{{ type === 'salida' ? 'Unidades que salen' : 'Nuevo stock total' }}</label>
      <input id="quantity" v-model.number="quantity" type="number" inputmode="numeric" min="0" max="9999" step="1" autofocus
        :aria-invalid="!!message" aria-describedby="stock-error" @blur="touched = true"
        class="mt-2 w-full rounded-xl border border-line bg-bg px-4 py-3" />
      <p id="stock-error" role="alert" class="mt-2 min-h-5 text-sm text-out">{{ message }}</p>

      <div class="mt-4 flex justify-end gap-3">
        <button type="button" class="min-h-11 cursor-pointer rounded-full border border-line px-5 font-medium" @click="dialog?.close()">Cancelar</button>
        <button type="submit" :disabled="saving" class="min-h-11 cursor-pointer rounded-full bg-accent px-5 font-semibold text-on-accent disabled:opacity-60">
          {{ saving ? 'Guardando…' : type === 'salida' ? 'Registrar salida' : 'Ajustar stock' }}
        </button>
      </div>
    </form>
  </dialog>
</template>
