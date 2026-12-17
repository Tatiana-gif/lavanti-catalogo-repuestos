import { computed, ref, type Ref } from 'vue'
import { matchesQuery } from '../lib/search'
import type { Category, Product } from '../types/product'

export function useCatalogFilter(products: Ref<Product[]>) {
  const query = ref('')
  const category = ref<Category | null>(null)

  const visible = computed(() =>
    products.value.filter((p) =>
      (!category.value || p.category === category.value) &&
      matchesQuery(`${p.name} ${p.sku} ${p.brand} ${p.compatibility}`, query.value))
  )

  function clear() {
    query.value = ''
    category.value = null
  }

  return { query, category, visible, clear }
}
