import type { Product } from '../types/product'

// Datos temporales; en la etapa 2 se reemplazan por Supabase.
export const sampleProducts: Product[] = [
  { id: 1, sku: 'FRE-001', name: 'Pastillas de freno delanteras', brand: 'Brembo', category: 'Frenos', compatibility: 'Bajaj Pulsar NS 200', price_cop: 95000, stock: 24, min_stock: 5 },
  { id: 2, sku: 'MOT-001', name: 'Filtro de aceite', brand: 'Bajaj', category: 'Motor', compatibility: 'Bajaj Pulsar NS 200', price_cop: 18000, stock: 45, min_stock: 10 },
  { id: 3, sku: 'TRA-002', name: 'Cadena reforzada 428', brand: 'DID', category: 'Transmisión', compatibility: 'Suzuki GN 125', price_cop: 79000, stock: 2, min_stock: 5 },
  { id: 4, sku: 'ELE-003', name: 'Bombillo LED para farola', brand: 'Philips', category: 'Eléctrico', compatibility: 'motos con base H4', price_cop: 89000, stock: 0, min_stock: 5 },
  { id: 5, sku: 'SUS-001', name: 'Amortiguadores traseros (par)', brand: 'YSS', category: 'Suspensión', compatibility: 'Suzuki GN 125', price_cop: 320000, stock: 7, min_stock: 2 },
  { id: 6, sku: 'LLA-001', name: 'Llanta trasera 130/70-17', brand: 'Michelin', category: 'Llantas y neumáticos', compatibility: 'Bajaj Pulsar NS 200', price_cop: 320000, stock: 9, min_stock: 3 },
]
