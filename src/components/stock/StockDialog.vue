<script setup lang="ts">
import { computed, onMounted, ref, useTemplateRef } from 'vue'
import { useStockMovement } from '../../composables/useStockMovement'
import { validateMovement, type MovementType } from '../../lib/stock'
import type { Product } from '../../types/product'
import CategoryChip from '../catalog/CategoryChip.vue'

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
    class="leaf-win m-auto w-[min(28rem,calc(100%-2rem))] overflow-hidden border border-line bg-surface p-0 text-text shadow-(--shadow) backdrop:bg-black/60 max-sm:mb-0 max-sm:w-full max-sm:max-w-none">
    <header class="flex items-center gap-3 border-b border-line bg-lila/60 px-5 py-4">
      <CategoryChip :slug="product.category.slug" size="md" />
      <div class="min-w-0">
        <h2 id="stock-title" class="text-xl font-extrabold">Mover stock</h2>
        <p class="truncate text-sm text-muted">{{ product.sku }} · {{ product.name }}</p>
      </div>
    </header>

    <form class="p-5" novalidate @submit.prevent="submit">
      <fieldset>
        <legend class="sr-only">Tipo de movimiento</legend>
        <div class="leaf-btn grid grid-cols-2 gap-1 bg-alt p-1">
          <label v-for="o in options" :key="o.value"
            class="leaf-btn cursor-pointer py-2 text-center text-title transition-colors duration-250 hover:bg-lila has-checked:hover:bg-[#521fff] has-checked:bg-accent-btn has-checked:text-on-accent has-focus-visible:outline-3 has-focus-visible:outline-accent-strong">
            <input v-model="type" type="radio" :value="o.value" class="sr-only" />
            <span class="block text-sm font-bold">{{ o.label }}</span>
            <span class="block text-xs">{{ o.hint }}</span>
          </label>
        </div>
      </fieldset>

      <label for="quantity" class="mt-5 block text-center text-sm font-bold text-title">{{ type === 'salida' ? 'Unidades que salen' : 'Nuevo stock total' }}</label>
      <div class="mt-2 flex items-center justify-center gap-3">
        <button type="button" aria-label="Restar una unidad" class="btn btn-ghost size-12 p-0 text-2xl" @click="step(-1)">−</button>
        <input id="quantity" v-model.number="quantity" type="number" inputmode="numeric" min="0" max="9999" step="1" autofocus placeholder="0"
          :aria-invalid="!!message" aria-describedby="stock-error" @blur="touched = true"
          class="leaf-btn w-28 border border-line bg-bg py-3 text-center text-2xl font-extrabold text-title tabular-nums" />
        <button type="button" aria-label="Sumar una unidad" class="btn btn-ghost size-12 p-0 text-2xl" @click="step(1)">+</button>
      </div>
      <p id="stock-error" role="alert" class="mt-2 min-h-5 text-center text-sm font-semibold text-out">{{ message }}</p>

      <dl class="leaf-btn mt-2 grid grid-cols-2 border border-line py-3 text-center">
        <div><dt class="text-xs text-muted">Stock actual</dt><dd class="text-xl font-extrabold text-title tabular-nums">{{ product.stock }}</dd></div>
        <div class="border-l border-line"><dt class="text-xs text-muted">Quedará en</dt><dd class="text-xl font-extrabold text-accent-strong tabular-nums">{{ result ?? '—' }}</dd></div>
      </dl>

      <div class="mt-5 grid grid-cols-2 gap-3">
        <button type="button" class="btn btn-ghost" @click="dialog?.close()">Cancelar</button>
        <button type="submit" :disabled="saving" class="btn btn-primary px-3">
          {{ saving ? 'Guardando…' : type === 'salida' ? 'Registrar salida' : 'Ajustar stock' }}
        </button>
      </div>
    </form>
  </dialog>
</template>
