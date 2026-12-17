import { onMounted, ref, shallowRef } from 'vue'
import { supabase } from '../lib/supabase'
import type { Category, Product } from '../types/product'

type Row = Omit<Product, 'category'> & { category: { name: Category } }

export function useProducts() {
  const products = shallowRef<Product[]>([])
  const loading = ref(true)
  const error = ref('')

  async function load() {
    loading.value = true
    error.value = ''
    try {
      if (!supabase) throw new Error('Faltan las variables de Supabase en .env')
      const res = await supabase
        .from('products')
        .select('id, sku, name, brand, compatibility, price_cop, stock, min_stock, category:categories(name)')
        .order('sku')
        .overrideTypes<Row[], { merge: false }>()
      if (res.error) throw res.error
      products.value = res.data.map((row) => ({ ...row, category: row.category.name }))
    } catch (e) {
      console.error(e)
      error.value = 'No pudimos cargar el catálogo. Revisa tu conexión e inténtalo de nuevo.'
    } finally {
      loading.value = false
    }
  }

  function setStock(id: number, stock: number) {
    products.value = products.value.map((p) => (p.id === id ? { ...p, stock } : p))
  }

  onMounted(load)
  return { products, loading, error, load, setStock }
}
