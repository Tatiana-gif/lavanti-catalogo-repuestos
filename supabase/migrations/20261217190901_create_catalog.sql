-- Catálogo de repuestos: categorías, productos y movimientos de stock.
-- La app no tiene login: el público puede leer, pero nunca escribir en las
-- tablas. El stock solo cambia mediante register_stock_movement().

create table public.categories (
  id   bigint generated always as identity primary key,
  name text not null unique,
  slug text not null unique
);

create table public.products (
  id            bigint generated always as identity primary key,
  category_id   bigint not null references public.categories (id),
  sku           text not null unique,
  name          text not null,
  brand         text not null,
  description   text not null default '',
  compatibility text not null default '',
  price_cop     integer not null check (price_cop >= 0),
  stock         integer not null default 0 check (stock between 0 and 9999),
  min_stock     integer not null default 5 check (min_stock >= 0),
  image_url     text,
  created_at    timestamptz not null default now(),
  updated_at    timestamptz not null default now()
);

create index products_category_id_idx on public.products (category_id);

create table public.stock_movements (
  id           bigint generated always as identity primary key,
  product_id   bigint not null references public.products (id) on delete cascade,
  type         text not null check (type in ('salida', 'ajuste')),
  stock_before integer not null,
  stock_after  integer not null check (stock_after >= 0),
  created_at   timestamptz not null default now()
);

create index stock_movements_product_id_idx
  on public.stock_movements (product_id, created_at desc);

-- Seguridad: RLS en todas las tablas y solo lectura para el público.
alter table public.categories      enable row level security;
alter table public.products        enable row level security;
alter table public.stock_movements enable row level security;

revoke all on public.categories, public.products, public.stock_movements
  from anon, authenticated;
grant select on public.categories, public.products, public.stock_movements
  to anon;

create policy "Lectura pública de categorías"
  on public.categories for select to anon using (true);
create policy "Lectura pública de productos"
  on public.products for select to anon using (true);
create policy "Lectura pública de movimientos"
  on public.stock_movements for select to anon using (true);

-- salida: resta p_quantity unidades.  ajuste: fija el stock en p_quantity.
-- SECURITY DEFINER es intencional: es la única vía de escritura del público.
create function public.register_stock_movement(
  p_product_id bigint,
  p_type       text,
  p_quantity   integer
)
returns integer
language plpgsql
security definer
set search_path = ''
as $$
declare
  v_before integer;
  v_after  integer;
begin
  if p_quantity is null or p_quantity < 0 or p_quantity > 9999 then
    raise exception 'La cantidad debe estar entre 0 y 9999';
  end if;

  -- Bloquea la fila para que dos salidas simultáneas no se pisen.
  select stock into v_before
  from public.products
  where id = p_product_id
  for update;

  if not found then
    raise exception 'El producto no existe';
  end if;

  if p_type = 'salida' then
    if p_quantity = 0 then
      raise exception 'La salida debe ser de al menos 1 unidad';
    end if;
    if p_quantity > v_before then
      raise exception 'Stock insuficiente: quedan % unidades', v_before;
    end if;
    v_after := v_before - p_quantity;
  elsif p_type = 'ajuste' then
    v_after := p_quantity;
  else
    raise exception 'Tipo de movimiento no válido';
  end if;

  update public.products
  set stock = v_after, updated_at = now()
  where id = p_product_id;

  insert into public.stock_movements (product_id, type, stock_before, stock_after)
  values (p_product_id, p_type, v_before, v_after);

  return v_after;
end;
$$;

revoke execute on function public.register_stock_movement(bigint, text, integer)
  from public, anon, authenticated;
grant execute on function public.register_stock_movement(bigint, text, integer)
  to anon;
