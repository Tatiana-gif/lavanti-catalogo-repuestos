export interface Category {
  name: string
  slug: string
}

export interface Product {
  id: number
  sku: string
  name: string
  brand: string
  description: string
  compatibility: string
  price_cop: number
  stock: number
  min_stock: number
  image_url: string | null
  category: Category
}

export interface Movement {
  id: number
  type: 'salida' | 'ajuste'
  stock_before: number
  stock_after: number
  created_at: string
  product: Pick<Product, 'sku' | 'name'>
}

/** Ícono de la categoría, servido desde public/iconos. */
export const categoryIcon = (slug: string) => `/iconos/${slug}.svg`
