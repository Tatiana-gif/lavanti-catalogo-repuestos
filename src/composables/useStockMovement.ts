import { ref } from 'vue'
import { supabase } from '../lib/supabase'
import type { MovementType } from '../lib/stock'

export function useStockMovement() {
  const saving = ref(false)
  const error = ref('')

  /** Devuelve el stock resultante, o null si falló. */
  async function register(productId: number, type: MovementType, quantity: number): Promise<number | null> {
    saving.value = true
    error.value = ''
    try {
      if (!supabase) throw new Error('Sin conexión configurada')
      const res = await supabase.rpc('register_stock_movement', { p_product_id: productId, p_type: type, p_quantity: quantity })
      if (res.error) throw res.error
      return res.data as number
    } catch (e) {
      console.error(e)
      // P0001 son los mensajes en español que lanza nuestra función.
      const { code, message } = e as { code?: string; message?: string }
      error.value = code === 'P0001' && message ? message : 'No se pudo guardar. Inténtalo de nuevo.'
      return null
    } finally {
      saving.value = false
    }
  }

  return { saving, error, register }
}
