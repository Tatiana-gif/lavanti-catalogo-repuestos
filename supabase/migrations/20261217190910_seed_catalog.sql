-- Datos de ejemplo: 6 categorías y 15 repuestos de moto, precios en COP.
-- Stock bajo (0 < stock <= min_stock): FRE-002 y TRA-002. Agotado: ELE-003.

insert into public.categories (name, slug) values
  ('Frenos',                 'frenos'),
  ('Motor',                  'motor'),
  ('Transmisión',            'transmision'),
  ('Eléctrico',              'electrico'),
  ('Suspensión',             'suspension'),
  ('Llantas y neumáticos',   'llantas');

insert into public.products
  (category_id, sku, name, brand, description, compatibility, price_cop, stock, min_stock)
select c.id, v.sku, v.name, v.brand, v.description, v.compatibility, v.price_cop, v.stock, v.min_stock
from (values
  ('frenos', 'FRE-001', 'Pastillas de freno delanteras', 'Brembo', 'Juego de pastillas para freno de disco delantero.', 'Bajaj Pulsar NS 200', 95000, 24, 5),
  ('frenos', 'FRE-002', 'Disco de freno delantero', 'Brembo', 'Disco ventilado de acero inoxidable.', 'Yamaha FZ 2.0', 290000, 3, 5),
  ('frenos', 'FRE-003', 'Bandas de freno traseras', 'Honda', 'Juego de bandas para freno de tambor trasero.', 'Honda CB 125F', 32000, 30, 8),
  ('motor', 'MOT-001', 'Filtro de aceite', 'Bajaj', 'Filtro de aceite de reemplazo para mantenimiento periódico.', 'Bajaj Pulsar NS 200', 18000, 45, 10),
  ('motor', 'MOT-002', 'Filtro de aire', 'Yamaha', 'Elemento filtrante de aire para uso urbano y carretera.', 'Yamaha FZ 2.0', 42000, 18, 5),
  ('motor', 'MOT-003', 'Aceite 4T 20W-50 1 litro', 'Motul', 'Aceite para motor de cuatro tiempos.', 'Motos 4T que requieran 20W-50', 46000, 60, 12),
  ('transmision', 'TRA-001', 'Kit de arrastre', 'DID', 'Incluye cadena, piñón y corona.', 'AKT NKD 125', 175000, 12, 4),
  ('transmision', 'TRA-002', 'Cadena reforzada 428', 'DID', 'Cadena reforzada de paso 428.', 'Suzuki GN 125', 79000, 2, 5),
  ('electrico', 'ELE-001', 'Batería 12V sellada', 'Yuasa', 'Batería libre de mantenimiento.', 'Yamaha FZ 2.0', 165000, 10, 3),
  ('electrico', 'ELE-002', 'Bujía estándar', 'NGK', 'Bujía de encendido de níquel.', 'Honda CB 125F', 16000, 50, 10),
  ('electrico', 'ELE-003', 'Bombillo LED para farola', 'Philips', 'Bombillo LED de luz blanca, altas y bajas.', 'Motos con base H4', 89000, 0, 5),
  ('suspension', 'SUS-001', 'Amortiguadores traseros (par)', 'YSS', 'Par de amortiguadores con precarga ajustable.', 'Suzuki GN 125', 320000, 7, 2),
  ('suspension', 'SUS-002', 'Retenedores de suspensión delantera', 'Yamaha', 'Par de retenedores de aceite para las barras.', 'Yamaha FZ 2.0', 38000, 20, 5),
  ('llantas', 'LLA-001', 'Llanta trasera 130/70-17', 'Michelin', 'Llanta sellomática para asfalto seco y mojado.', 'Bajaj Pulsar NS 200', 320000, 9, 3),
  ('llantas', 'LLA-002', 'Neumático rin 18', 'Pirelli', 'Neumático (cámara) para rin 18.', 'Suzuki GN 125', 42000, 35, 8)
) as v (slug, sku, name, brand, description, compatibility, price_cop, stock, min_stock)
join public.categories c on c.slug = v.slug;
