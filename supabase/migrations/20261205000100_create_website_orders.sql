create table if not exists public.anngie_orders (
  id uuid primary key default gen_random_uuid(),
  order_number text not null unique,
  channel text not null check (channel in ('WHATSAPP', 'WEBSITE')),
  customer_name text not null,
  customer_email text,
  customer_phone text not null,
  delivery_address text not null,
  notes text,
  status text not null check (status in ('AWAITING_WHATSAPP', 'PLACED', 'CONFIRMED', 'PROCESSING', 'SHIPPED', 'DELIVERED', 'CANCELLED')),
  subtotal numeric(10, 2) not null check (subtotal >= 250),
  shipping_charge numeric(10, 2),
  total numeric(10, 2) not null,
  payment_method text not null check (payment_method in ('WHATSAPP', 'COD')),
  payment_status text not null default 'PENDING',
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table if not exists public.anngie_order_items (
  id bigint generated always as identity primary key,
  order_id uuid not null references public.anngie_orders(id) on delete cascade,
  product_id text not null,
  product_name text not null,
  product_size text,
  product_image text,
  quantity integer not null check (quantity > 0),
  unit_price numeric(10, 2) not null check (unit_price > 0),
  line_total numeric(10, 2) not null check (line_total > 0)
);

create index if not exists anngie_orders_created_at_idx
  on public.anngie_orders (created_at desc);
create index if not exists anngie_orders_phone_idx
  on public.anngie_orders (customer_phone);
create index if not exists anngie_order_items_order_id_idx
  on public.anngie_order_items (order_id);

alter table public.anngie_orders enable row level security;
alter table public.anngie_order_items enable row level security;

revoke all on public.anngie_orders from anon, authenticated;
revoke all on public.anngie_order_items from anon, authenticated;

create or replace function public.create_anngie_order(p_order jsonb, p_items jsonb)
returns jsonb
language plpgsql
security definer
set search_path = public, pg_temp
as $$
declare
  saved public.anngie_orders%rowtype;
  item jsonb;
  saved_items jsonb;
begin
  insert into public.anngie_orders (
    order_number, channel, customer_name, customer_email, customer_phone,
    delivery_address, notes, status, subtotal, shipping_charge, total,
    payment_method, payment_status
  ) values (
    p_order->>'order_number', p_order->>'channel', p_order->>'customer_name',
    nullif(p_order->>'customer_email', ''), p_order->>'customer_phone',
    p_order->>'delivery_address', nullif(p_order->>'notes', ''),
    p_order->>'status', (p_order->>'subtotal')::numeric,
    nullif(p_order->>'shipping_charge', '')::numeric,
    (p_order->>'total')::numeric, p_order->>'payment_method',
    p_order->>'payment_status'
  ) returning * into saved;

  for item in select value from jsonb_array_elements(p_items)
  loop
    insert into public.anngie_order_items (
      order_id, product_id, product_name, product_size, product_image,
      quantity, unit_price, line_total
    ) values (
      saved.id, item->>'product_id', item->>'product_name',
      nullif(item->>'product_size', ''), nullif(item->>'product_image', ''),
      (item->>'quantity')::integer, (item->>'unit_price')::numeric,
      (item->>'line_total')::numeric
    );
  end loop;

  select coalesce(jsonb_agg(to_jsonb(oi) order by oi.id), '[]'::jsonb)
    into saved_items
    from public.anngie_order_items oi
    where oi.order_id = saved.id;

  return jsonb_build_object(
    'id', saved.id,
    'orderNumber', saved.order_number,
    'channel', saved.channel,
    'status', saved.status,
    'subtotal', saved.subtotal,
    'total', saved.total,
    'createdAt', saved.created_at,
    'items', saved_items
  );
end;
$$;

revoke all on function public.create_anngie_order(jsonb, jsonb) from public, anon, authenticated;
grant execute on function public.create_anngie_order(jsonb, jsonb) to service_role;
