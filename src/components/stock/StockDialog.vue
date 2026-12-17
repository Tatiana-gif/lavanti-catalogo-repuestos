<script setup lang="ts">
import { computed, onMounted, ref, useTemplateRef } from 'vue'
import { useStockMovement } from '../../composables/useStockMovement'
import { validateMovement, type MovementType } from '../../lib/stock'
import type { Product } from '../../types/product'
import CategoryIcon from '../catalog/CategoryIcon.vue'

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

/** Stock que quedará, o null si el dato aún no es válido. */
const result = computed(() => {
  if (invalid.value || quantity.value === '') return null
  return type.value === 'salida' ? props.product.stock - quantity.value : quantity.value
})

function step(delta: number) {
  const base = quantity.value === '' ? (type.value === 'ajuste' ? props.product.stock : 0) : quantity.value
  quantity.value = Math.min(9999, Math.max(0, base + delta))
  touched.value = true
}

const options = [
  { value: 'salida', label: 'Salida', hint: 'Resta unidades' },
  { value: 'ajuste', label: 'Ajuste', hint: 'Fija el total' },
] as const

onMounted(() => dialog.value?.showModal())
</script>

<template>
  <dialog ref="dialog" aria-labelledby="stock-title" @close="emit('close')"
    class="m-auto w-[min(26rem,calc(100%-2rem))] overflow-hidden rounded-3xl border-2 border-accent/50 bg-surface p-0 text-text shadow-2xl backdrop:bg-black/60 backdrop:backdrop-blur-sm">
    <header class="flex items-center gap-4 bg-linear-to-br from-accent/20 to-accent/5 p-5">
      <span class="grid size-14 shrink-0 place-items-center rounded-2xl bg-surface text-accent">
        <CategoryIcon :category="product.category" class="size-8" />
      </span>
      <div>
        <h2 id="stock-title" class="text-lg font-bold">Mover stock</h2>
        <p class="text-sm text-muted">{{ product.name }} · {{ product.sku }}</p>
      </div>
    </header>

    <form class="p-5" novalidate @submit.prevent="submit">
      <fieldset>
        <legend class="sr-only">Tipo de movimiento</legend>
        <div class="grid grid-cols-2 gap-1 rounded-2xl bg-bg p-1">
          <label v-for="o in options" :key="o.value"
            class="cursor-pointer rounded-xl py-2 text-center has-checked:bg-accent has-checked:text-on-accent has-focus-visible:outline-3 has-focus-visible:outline-accent">
            <input v-model="type" type="radio" :value="o.value" class="sr-only" />
            <span class="block text-sm font-semibold">{{ o.label }}</span>
            <span class="block text-xs">{{ o.hint }}</span>
          </label>
        </div>
      </fieldset>

      <label for="quantity" class="mt-5 block text-center text-sm font-semibold">{{ type === 'salida' ? 'Unidades que salen' : 'Nuevo stock total' }}</label>
      <div class="mt-2 flex items-center justify-center gap-3">
        <button type="button" aria-label="Restar una unidad" class="size-12 cursor-pointer rounded-full border border-line text-2xl hover:border-accent hover:bg-accent/10" @click="step(-1)">−</button>
        <input id="quantity" v-model.number="quantity" type="number" inputmode="numeric" min="0" max="9999" step="1" autofocus placeholder="0"
          :aria-invalid="!!message" aria-describedby="stock-error" @blur="touched = true"
          class="w-28 rounded-2xl border border-line bg-bg py-3 text-center text-2xl font-bold tabular-nums" />
        <button type="button" aria-label="Sumar una unidad" class="size-12 cursor-pointer rounded-full border border-line text-2xl hover:border-accent hover:bg-accent/10" @click="step(1)">+</button>
      </div>
      <p id="stock-error" role="alert" class="mt-2 min-h-5 text-center text-sm text-out">{{ message }}</p>

      <dl class="mt-2 grid grid-cols-2 rounded-2xl border border-line py-3 text-center">
        <div><dt class="text-xs text-muted">Stock actual</dt><dd class="text-xl font-bold tabular-nums">{{ product.stock }}</dd></div>
        <div class="border-l border-line"><dt class="text-xs text-muted">Quedará en</dt><dd class="text-xl font-bold tabular-nums text-accent">{{ result ?? '—' }}</dd></div>
      </dl>

      <div class="mt-5 grid grid-cols-2 gap-3">
        <button type="button" class="min-h-11 cursor-pointer rounded-full border border-line font-medium hover:border-accent" @click="dialog?.close()">Cancelar</button>
        <button type="submit" :disabled="saving" class="min-h-11 cursor-pointer rounded-full bg-accent px-3 font-semibold text-on-accent transition duration-200 enabled:hover:bg-blue-900 enabled:hover:text-white disabled:cursor-wait disabled:opacity-60">
          {{ saving ? 'Guardando…' : type === 'salida' ? 'Registrar salida' : 'Ajustar stock' }}
        </button>
      </div>
    </form>
  </dialog>
</template>
