-- Vuelve a los 15 productos que pide la prueba.
delete from public.products where sku in ('TRA-003', 'TRA-004');
