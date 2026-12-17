import type { Product } from '../types/product'

export type StockLevel = 'ok' | 'low' | 'out'

export function stockLevel({ stock, min_stock }: Pick<Product, 'stock' | 'min_stock'>): StockLevel {
  if (stock === 0) return 'out'
  return stock <= min_stock ? 'low' : 'ok'
}

const tones: Record<StockLevel, string> = { ok: 'text-ok bg-ok-bg', low: 'text-warn bg-warn-bg', out: 'text-out bg-out-bg' }

/** Texto y colores del estado. El texto siempre acompaña al color. */
export function stockStatus(product: Pick<Product, 'stock' | 'min_stock'>) {
  const level = stockLevel(product)
  const label = level === 'out' ? 'Agotado' : level === 'low' ? `Stock bajo: ${product.stock}` : `${product.stock} disponibles`
  return { level, label, tone: tones[level] }
}

export type MovementType = 'salida' | 'ajuste'

/** Devuelve el mensaje de error, o '' si el movimiento es válido. La base de datos vuelve a validar. */
export function validateMovement(type: MovementType, quantity: number | '', stock: number): string {
  if (quantity === '' || !Number.isInteger(quantity)) return 'Escribe un número entero.'
  if (quantity < 0 || quantity > 9999) return 'La cantidad debe estar entre 0 y 9999.'
  if (type === 'salida' && quantity === 0) return 'La salida debe ser de al menos 1 unidad.'
  if (type === 'salida' && quantity > stock) return `Stock insuficiente: quedan ${stock} unidades.`
  return ''
}
