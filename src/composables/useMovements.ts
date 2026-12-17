import { ref, shallowRef } from 'vue'
import { supabase } from '../lib/supabase'
import type { Movement } from '../types/product'

const movements = shallowRef<Movement[]>([])
const error = ref('')

/** Últimos movimientos de stock, del más reciente al más antiguo. */
async function load() {
  error.value = ''
  try {
    if (!supabase) throw new Error('Sin conexión configurada')
    const res = await supabase
      .from('stock_movements')
      .select('id, type, stock_before, stock_after, created_at, product:products(sku, name)')
      .order('created_at', { ascending: false })
      .limit(8)
      .overrideTypes<Movement[], { merge: false }>()
    if (res.error) throw res.error
    movements.value = res.data
  } catch (e) {
    console.error(e)
    error.value = 'No pudimos cargar los movimientos.'
  }
}

export function useMovements() {
  return { movements, error, load }
}
