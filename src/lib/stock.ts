import type { Product } from '../types/product'

export function stockStatus({ stock, min_stock }: Pick<Product, 'stock' | 'min_stock'>) {
  if (stock === 0) return { label: 'Agotado', tone: 'text-out bg-out/10' }
  if (stock <= min_stock) return { label: `Stock bajo: ${stock}`, tone: 'text-warn bg-warn/10' }
  return { label: `${stock} disponibles`, tone: 'text-ok bg-ok/10' }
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
