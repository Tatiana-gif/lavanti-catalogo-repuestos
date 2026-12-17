import { computed, ref, type Ref } from 'vue'
import { matchesQuery } from '../lib/search'
import type { Product } from '../types/product'

export function useCatalogFilter(products: Ref<Product[]>) {
  const query = ref('')
  const category = ref<string | null>(null)

  const visible = computed(() =>
    products.value.filter((p) =>
      (!category.value || p.category.slug === category.value) &&
      matchesQuery(`${p.name} ${p.sku} ${p.description} ${p.compatibility} ${p.category.name}`, query.value)),
  )

  function clear() {
    query.value = ''
    category.value = null
  }

  return { query, category, visible, clear }
}
