import { computed, ref } from 'vue'
import { normalize } from '../lib/format'
import type { Category, Product } from '../types/product'

export function useCatalogFilter(products: Product[]) {
  const query = ref('')
  const category = ref<Category | null>(null)

  const visible = computed(() => {
    const q = normalize(query.value.trim())
    return products.filter((p) =>
      (!category.value || p.category === category.value) &&
      normalize(`${p.name} ${p.sku} ${p.brand} ${p.compatibility}`).includes(q))
  })

  function clear() {
    query.value = ''
    category.value = null
  }

  return { query, category, visible, clear }
}
