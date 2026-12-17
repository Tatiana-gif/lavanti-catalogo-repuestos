import { computed, ref, shallowRef } from 'vue'
import { supabase } from '../lib/supabase'
import type { Category, Product } from '../types/product'

const products = shallowRef<Product[]>([])
const loading = ref(true)
const error = ref('')
let started = false

async function load() {
  loading.value = true
  error.value = ''
  try {
    if (!supabase) throw new Error('Faltan las variables de Supabase en .env')
    const res = await supabase
      .from('products')
      .select('id, sku, name, brand, description, compatibility, price_cop, stock, min_stock, image_url, category:categories(name, slug)')
      .order('sku')
      .overrideTypes<Product[], { merge: false }>()
    if (res.error) throw res.error
    products.value = res.data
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

/** Categorías presentes en el catálogo, en el orden en que llegan. */
const categories = computed<Category[]>(() => [...new Map(products.value.map((p) => [p.category.slug, p.category])).values()])

export function useProducts() {
  if (!started) {
    started = true
    void load()
  }
  return { products, categories, loading, error, load, setStock }
}
