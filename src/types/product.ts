export const CATEGORIES = ['Frenos', 'Motor', 'Transmisión', 'Eléctrico', 'Suspensión', 'Llantas y neumáticos'] as const
export type Category = (typeof CATEGORIES)[number]

export interface Product {
  id: number
  sku: string
  name: string
  brand: string
  category: Category
  compatibility: string
  price_cop: number
  stock: number
  min_stock: number
}
