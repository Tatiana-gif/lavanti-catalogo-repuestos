-- Catálogo de repuestos para lavadoras y secadoras industriales.
-- Reemplaza los datos de ejemplo anteriores (repuestos de moto). No cambia
-- tablas, permisos ni la función de stock. Precios en COP, de ejemplo.

delete from public.stock_movements;
delete from public.products;
delete from public.categories;

insert into public.categories (name, slug) values
  ('Motor y transmisión',  'motor-transmision'),
  ('Agua y drenaje',       'agua-drenaje'),
  ('Control eléctrico',    'control-electrico'),
  ('Sensores y seguridad', 'sensores-seguridad'),
  ('Sellos y suspensión',  'sellos-suspension'),
  ('Secado',               'secado');

insert into public.products
  (category_id, sku, name, brand, description, compatibility, price_cop, stock, min_stock, image_url)
select c.id, v.sku, v.name, 'Genérica', v.description, v.compatibility, v.price_cop, v.stock, v.min_stock,
       '/repuestos/' || lower(v.sku) || '.webp'
from (values
  ('motor-transmision',  'MOT-001', 'Motor de lavado y centrifugado', 'Motor trifásico de dos velocidades para lavado y centrifugado.', 'Lavadoras de carga frontal de 18 a 32 kg', 1850000, 4, 2),
  ('motor-transmision',  'MOT-002', 'Correa de transmisión en V', 'Correa que transmite el giro del motor a la polea del tambor.', 'Lavadoras de carga frontal de 18 a 32 kg', 145000, 18, 5),
  ('motor-transmision',  'MOT-003', 'Rodamiento de bolas 6203', 'Rodamiento sellado para el eje del tambor.', 'Lavadoras de 18 a 24 kg', 38000, 3, 6),
  ('agua-drenaje',       'AGU-001', 'Bomba de drenaje', 'Bomba que evacúa el agua al terminar cada ciclo.', 'Lavadoras con drenaje por bomba', 320000, 9, 3),
  ('agua-drenaje',       'AGU-002', 'Electroválvula de entrada de agua', 'Válvula solenoide que controla el llenado de agua fría o caliente.', 'Lavadoras de carga frontal de 18 a 52 kg', 185000, 0, 4),
  ('agua-drenaje',       'AGU-003', 'Manguera de llenado con protección antifugas', 'Manguera que corta el paso del agua si detecta una fuga.', 'Lavadoras con toma de 3/4"', 98000, 22, 6),
  ('control-electrico',  'ELE-001', 'Tarjeta de control electrónica', 'Placa que gestiona programas, tiempos y temperaturas.', 'Lavadoras de carga frontal de 18 a 32 kg', 1450000, 3, 2),
  ('control-electrico',  'ELE-002', 'Contactor de potencia', 'Contactor para conmutar el motor y la calefacción.', 'Lavadoras y secadoras industriales', 210000, 12, 4),
  ('control-electrico',  'ELE-003', 'Condensador de arranque', 'Condensador que da el impulso inicial al motor monofásico.', 'Secadoras y lavadoras monofásicas', 95000, 15, 5),
  ('sensores-seguridad', 'SEN-001', 'Presostato de nivel de agua', 'Detecta el nivel de agua dentro del tambor.', 'Lavadoras de carga frontal de 18 a 32 kg', 165000, 2, 4),
  ('sensores-seguridad', 'SEN-002', 'Termostato de seguridad', 'Corta la calefacción si la temperatura supera el límite.', 'Secadoras de 23 a 34 kg', 45000, 30, 8),
  ('sensores-seguridad', 'SEN-003', 'Fusible térmico', 'Protección de un solo uso contra sobrecalentamiento.', 'Secadoras de 23 a 34 kg', 28000, 40, 10),
  ('sellos-suspension',  'SEL-001', 'Retén del eje del tambor', 'Sello que impide que el agua llegue a los rodamientos.', 'Lavadoras de 18 a 24 kg', 62000, 16, 5),
  ('sellos-suspension',  'SEL-002', 'Amortiguador de suspensión', 'Reduce la vibración del tambor durante el centrifugado.', 'Lavadoras de carga frontal de 18 a 24 kg', 120000, 11, 4),
  ('secado',             'SEC-001', 'Bandeja de filtro de pelusa', 'Retiene la pelusa y mejora el flujo de aire.', 'Secadoras de 23 a 34 kg', 260000, 8, 3),
  ('secado',             'SEC-002', 'Resistencia de calefacción', 'Elemento que calienta el aire de secado.', 'Secadoras eléctricas de 23 a 34 kg', 380000, 6, 2)
) as v (slug, sku, name, description, compatibility, price_cop, stock, min_stock)
join public.categories c on c.slug = v.slug;
