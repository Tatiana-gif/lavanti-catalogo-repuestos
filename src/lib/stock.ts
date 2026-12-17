import type { Product } from '../types/product'

export function stockStatus({ stock, min_stock }: Pick<Product, 'stock' | 'min_stock'>) {
  if (stock === 0) return { label: 'Agotado', tone: 'text-out bg-out/10' }
  if (stock <= min_stock) return { label: `Stock bajo: ${stock}`, tone: 'text-warn bg-warn/10' }
  return { label: `${stock} disponibles`, tone: 'text-ok bg-ok/10' }
}
