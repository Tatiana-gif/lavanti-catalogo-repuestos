-- Datos de ejemplo: repuestos de transmisión para Bajaj Pulsar NS 200.
insert into public.products
  (category_id, sku, name, brand, description, compatibility, price_cop, stock, min_stock)
select c.id, v.sku, v.name, v.brand, v.description, 'Bajaj Pulsar NS 200', v.price_cop, v.stock, v.min_stock
from (values
  ('TRA-003', 'Kit de arrastre 520', 'DID', 'Incluye cadena, piñón y corona.', 215000, 8, 3),
  ('TRA-004', 'Piñón de salida', 'Bajaj', 'Piñón delantero de reemplazo.', 35000, 14, 4)
) as v (sku, name, brand, description, price_cop, stock, min_stock)
join public.categories c on c.slug = 'transmision';
