-- Barmanta menu refresh + HPP support.
-- Run once in the Supabase SQL editor. Safe to run after the previous schema.
begin;

alter table public.menu_items add column if not exists cost integer not null default 0 check (cost >= 0);
alter table public.order_items add column if not exists cost integer not null default 0 check (cost >= 0);
alter table public.sale_items add column if not exists cost integer not null default 0 check (cost >= 0);

alter table public.store_settings enable row level security;
revoke all on public.store_settings from anon, authenticated;
drop policy if exists "staff read store settings" on public.store_settings;
create policy "staff read store settings" on public.store_settings for select to authenticated
  using (public.is_barmanta_staff());
drop policy if exists "admins update store settings" on public.store_settings;
create policy "admins update store settings" on public.store_settings for all to authenticated
  using (public.has_barmanta_role(array['admin', 'super_admin']))
  with check (public.has_barmanta_role(array['admin', 'super_admin']));
grant select, insert, update, delete on public.store_settings to authenticated;

-- HPP recipe and production assumptions are staff-only configuration. The
-- current browser app keeps a local copy as a fallback and mirrors this row
-- when the migration is installed.
insert into public.store_settings(key, value)
values ('hpp_config', '{"productionVolume":0,"targetRatio":0.3,"monthlyCosts":{"labor":0,"utilities":0,"depreciation":0,"other":0},"recipes":{}}'::jsonb)
on conflict (key) do nothing;

create or replace function public.get_staff_menu()
returns setof public.menu_items
language sql stable security definer set search_path = public, auth
as $$
  select * from public.menu_items
  where public.is_barmanta_staff()
  order by sort_order;
$$;
revoke select on public.menu_items from anon, authenticated;
revoke select (cost) on public.menu_items from anon, authenticated;
grant select (id, name, description, price, category, tone, tag, image, featured, available, sort_order, updated_at) on public.menu_items to anon, authenticated;
grant update (name, price, category, description, available, cost, updated_at) on public.menu_items to authenticated;
revoke all on function public.get_staff_menu() from public;
grant execute on function public.get_staff_menu() to authenticated;

insert into public.menu_items(id, name, description, price, category, tone, tag, featured, available, sort_order)
values
  ('black-coffee','Black Coffee','Classic Coffee Kopi Barmanta.',18000,'Classic Coffee','brown','',false,true,1),
  ('cafe-latte','Cafe Latte','Classic Coffee Kopi Barmanta.',18000,'Classic Coffee','gold','',false,true,2),
  ('cappuccino','Cappucino','Classic Coffee Kopi Barmanta.',18000,'Classic Coffee','green','',false,true,3),
  ('mocha','Mocha','Classic Coffee Kopi Barmanta.',18000,'Classic Coffee','cream','',false,true,4),
  ('butterscotch','Butterscotch','Flavour Coffee Kopi Barmanta.',20000,'Flavour Coffee','orange','',true,true,5),
  ('banana-coffee','Banana','Flavour Coffee Kopi Barmanta.',20000,'Flavour Coffee','mint','',false,true,6),
  ('caramel','Caramel','Flavour Coffee Kopi Barmanta.',20000,'Flavour Coffee','night','',false,true,7),
  ('dirty-matcha','Dirty Matcha','Flavour Coffee Kopi Barmanta.',20000,'Flavour Coffee','pink','',false,true,8),
  ('palm-sugar','Palm Sugar','Flavour Coffee Kopi Barmanta.',20000,'Flavour Coffee','brown','',false,true,9),
  ('pandan','Pandan','Flavour Coffee Kopi Barmanta.',20000,'Flavour Coffee','gold','',false,true,10),
  ('spanish','Spanish','Flavour Coffee Kopi Barmanta.',20000,'Flavour Coffee','green','',true,true,11),
  ('vanilla','Vanilla','Flavour Coffee Kopi Barmanta.',20000,'Flavour Coffee','cream','',false,true,12),
  ('mayun','Mayun','Flavour Coffee Kopi Barmanta.',20000,'Flavour Coffee','orange','',false,true,13),
  ('creamy-choco','Creamy Choco','Choco Series Kopi Barmanta.',20000,'Choco Series','mint','',false,true,14),
  ('strawberry-choco','Strawberry Choco','Choco Series Kopi Barmanta.',23000,'Choco Series','night','',false,true,15),
  ('banana-choco','Banana Choco','Choco Series Kopi Barmanta.',20000,'Choco Series','pink','',false,true,16),
  ('apple-tea','Apple Tea','Tea Series Kopi Barmanta.',15000,'Tea Series','brown','',false,true,17),
  ('lemon-tea','Lemon Tea','Tea Series Kopi Barmanta.',15000,'Tea Series','gold','',false,true,18),
  ('lychee-tea','Lychee Tea','Tea Series Kopi Barmanta.',15000,'Tea Series','green','',false,true,19),
  ('milk-tea','Milk Tea','Tea Series Kopi Barmanta.',15000,'Tea Series','cream','',false,true,20),
  ('banana-milk','Banana','Milk Series Kopi Barmanta.',15000,'Milk Series','orange','',false,true,21),
  ('caramel-milk','Caramel','Milk Series Kopi Barmanta.',15000,'Milk Series','mint','',false,true,22),
  ('melon-milk','Melon','Milk Series Kopi Barmanta.',15000,'Milk Series','night','',false,true,23),
  ('strawberry-milk','Strawberry','Milk Series Kopi Barmanta.',15000,'Milk Series','pink','',false,true,24),
  ('matcha-latte','Matcha Latte','Matcha Series Kopi Barmanta.',20000,'Matcha Series','brown','',true,true,25),
  ('strawberry-matcha','Strawberry Matcha','Matcha Series Kopi Barmanta.',23000,'Matcha Series','gold','',false,true,26),
  ('banana-matcha','Banana Matcha','Matcha Series Kopi Barmanta.',20000,'Matcha Series','green','',false,true,27),
  ('nata-melon','Nata de coco Melon','Refreshing Series Kopi Barmanta.',15000,'Refreshing Series','cream','',false,true,28),
  ('nata-orange','Nata de coco Orange','Refreshing Series Kopi Barmanta.',15000,'Refreshing Series','orange','',false,true,29),
  ('orange-squash','Orange Squash','Refreshing Series Kopi Barmanta.',15000,'Refreshing Series','mint','',false,true,30),
  ('lemon-squash','Lemon Squash','Refreshing Series Kopi Barmanta.',15000,'Refreshing Series','night','',false,true,31),
  ('berry-yakult','Berry Yakult','Refreshing Series Kopi Barmanta.',15000,'Refreshing Series','pink','',false,true,32),
  ('orange-yakult','Orange Yakult','Refreshing Series Kopi Barmanta.',15000,'Refreshing Series','brown','',false,true,33),
  ('melon-yakult','Melon Yakult','Refreshing Series Kopi Barmanta.',15000,'Refreshing Series','gold','',false,true,34),
  ('green-savana','Green Savana','Refreshing Series Kopi Barmanta.',15000,'Refreshing Series','green','',false,true,35),
  ('barmanta-platter','Barmanta Platter','Snack & Food Kopi Barmanta.',20000,'Snack & Food','cream','',true,true,36),
  ('dimsum','Dimsum (isi 4)','Snack & Food Kopi Barmanta.',18000,'Snack & Food','orange','',false,true,37),
  ('french-fries','French Fries','Snack & Food Kopi Barmanta.',15000,'Snack & Food','mint','',false,true,38),
  ('loaded-fries','Loaded Fries','Snack & Food Kopi Barmanta.',20000,'Snack & Food','night','',false,true,39),
  ('pisang-goreng','Pisang Goreng','Snack & Food Kopi Barmanta.',15000,'Snack & Food','pink','',false,true,40),
  ('toast','Toast','Snack & Food Kopi Barmanta.',15000,'Snack & Food','brown','',false,true,41),
  ('mie-goreng','Mie Goreng','Snack & Food Kopi Barmanta.',15000,'Snack & Food','gold','',false,true,42),
  ('mie-kuah','Mie Kuah','Snack & Food Kopi Barmanta.',15000,'Snack & Food','green','',false,true,43),
  ('mie-nyemek','Mie Nyemek','Snack & Food Kopi Barmanta.',15000,'Snack & Food','cream','',false,true,44),
  ('telur','Telur','Add On Kopi Barmanta.',3000,'Add On','orange','Add on',false,true,45),
  ('sosis','Sosis','Add On Kopi Barmanta.',3000,'Add On','mint','Add on',false,true,46),
  ('upsize','Upsize','Add On Kopi Barmanta.',3000,'Add On','night','Add on',false,true,47),
  ('espresso-shot','Espresso shot','Add On Kopi Barmanta.',3000,'Add On','pink','Add on',false,true,48),
  ('sea-salt-cream','Sea salt cream','Add On Kopi Barmanta.',3000,'Add On','brown','Add on',false,true,49),
  ('oat-milk','Oat Milk','Add On Kopi Barmanta.',5000,'Add On','gold','Add on',false,true,50),
  ('beans-espresso-shot','Espresso Shot','Add On Kopi Barmanta.',10000,'Add On','green','Add on',false,true,51),
  ('special-black','Black','Special Beans Kopi Barmanta.',22000,'Special Beans','cream','Special',true,true,52),
  ('special-white','White','Special Beans Kopi Barmanta.',23000,'Special Beans','orange','Special',false,true,53),
  ('mont-blanc','Mont Blanc','Special Beans Kopi Barmanta.',25000,'Special Beans','mint','Special',false,true,54),
  ('barmanta-beans','Barmanta','Special Beans Kopi Barmanta.',23000,'Special Beans','night','Special',false,true,55),
  ('barmanta-26','Barmanta 26''','Special Beans Kopi Barmanta.',23000,'Special Beans','pink','Special',false,true,56),
  ('dirty-latte','Dirty Latte','Special Beans Kopi Barmanta.',23000,'Special Beans','brown','Special',false,true,57),
  ('apple-coffee','Apple Coffee','Special Beans Kopi Barmanta.',23000,'Special Beans','gold','Special',false,true,58),
  ('cranberry-coffee','Cranberry Coffee','Special Beans Kopi Barmanta.',23000,'Special Beans','green','Special',false,true,59),
  ('orange-coffee','Orange Coffee','Special Beans Kopi Barmanta.',23000,'Special Beans','cream','Special',false,true,60),
  ('v60','V60','Special Beans Kopi Barmanta.',28000,'Special Beans','orange','Special',false,true,61)
on conflict (id) do update set
  name = excluded.name, description = excluded.description, price = excluded.price,
  category = excluded.category, tone = excluded.tone, tag = excluded.tag,
  featured = excluded.featured, available = excluded.available,
  sort_order = excluded.sort_order, updated_at = now();

update public.menu_items set available = false, updated_at = now()
where id in ('matcha-berry', 'choco-berry', 'berry-milk', 'extra-espresso');

-- Keep the per-item cost at transaction time so later HPP edits do not rewrite history.
create or replace function public.create_table_order(p_table_number text, p_items jsonb, p_customer_note text, p_session_code text)
returns jsonb language plpgsql security definer set search_path = public, auth as $$
declare
  v_order_id uuid;
  v_order_code text := 'BM-' || upper(substr(replace(gen_random_uuid()::text, '-', ''), 1, 7));
  v_subtotal integer := 0; v_tax integer := 0; v_total integer := 0;
  v_item jsonb; v_menu public.menu_items%rowtype; v_qty integer;
begin
  if p_table_number !~ '^[A-Za-z0-9-]{1,8}$' then raise exception 'Nomor meja tidak valid'; end if;
  if jsonb_typeof(p_items) <> 'array' or jsonb_array_length(p_items) = 0 or jsonb_array_length(p_items) > 40 then raise exception 'Item pesanan tidak valid'; end if;
  if coalesce(p_session_code, '') <> '' and p_session_code !~ '^[a-f0-9]{24}$' then raise exception 'Kode sesi tidak valid'; end if;
  for v_item in select value from jsonb_array_elements(p_items) loop
    v_qty := (v_item->>'quantity')::integer;
    if v_qty < 1 or v_qty > 99 then raise exception 'Jumlah item tidak valid'; end if;
    select * into v_menu from public.menu_items where id = v_item->>'menu_id' and available = true;
    if not found then raise exception 'Menu tidak tersedia'; end if;
    v_subtotal := v_subtotal + v_menu.price * v_qty;
  end loop;
  v_tax := round(v_subtotal * 0.05); v_total := v_subtotal + v_tax;
  insert into public.orders(order_code, table_number, status, subtotal, tax, total, payment_method, channel, customer_note, session_code)
  values (v_order_code, p_table_number, 'Baru', v_subtotal, v_tax, v_total, 'Bayar di kasir', 'QR Sesi', left(coalesce(p_customer_note, ''), 160), coalesce(p_session_code, '')) returning id into v_order_id;
  for v_item in select value from jsonb_array_elements(p_items) loop
    select * into v_menu from public.menu_items where id = v_item->>'menu_id' and available = true;
    insert into public.order_items(order_id, menu_id, item_name, unit_price, cost, quantity)
    values (v_order_id, v_menu.id, v_menu.name, v_menu.price, v_menu.cost, (v_item->>'quantity')::integer);
  end loop;
  return jsonb_build_object('id', v_order_id, 'order_code', v_order_code, 'table_number', p_table_number, 'session_code', coalesce(p_session_code, ''), 'subtotal', v_subtotal, 'tax', v_tax, 'total', v_total, 'status', 'Baru');
end; $$;

create or replace function public.create_table_order(p_table_number text, p_items jsonb, p_customer_note text default '')
returns jsonb language sql security definer set search_path = public, auth as $$
  select public.create_table_order(p_table_number, p_items, p_customer_note, '');
$$;

create or replace function public.create_staff_sale(p_items jsonb, p_payment_method text, p_discount_percent integer default 0)
returns jsonb language plpgsql security definer set search_path = public, auth as $$
declare
  v_sale_id uuid; v_sale_code text := 'BM-' || upper(substr(replace(gen_random_uuid()::text, '-', ''), 1, 7));
  v_subtotal integer := 0; v_tax integer := 0; v_total integer := 0; v_discount integer := 0;
  v_item jsonb; v_menu public.menu_items%rowtype; v_qty integer;
begin
  if not public.has_barmanta_role(array['cashier', 'admin', 'super_admin']) then raise exception 'Akun staf aktif diperlukan'; end if;
  if p_discount_percent not in (0, 10, 15, 20) then raise exception 'Diskon tidak valid'; end if;
  if jsonb_typeof(p_items) <> 'array' or jsonb_array_length(p_items) = 0 or jsonb_array_length(p_items) > 40 then raise exception 'Item penjualan tidak valid'; end if;
  for v_item in select value from jsonb_array_elements(p_items) loop
    v_qty := (v_item->>'quantity')::integer; if v_qty < 1 or v_qty > 999 then raise exception 'Jumlah item tidak valid'; end if;
    select * into v_menu from public.menu_items where id = v_item->>'menu_id'; if not found then raise exception 'Menu tidak ditemukan'; end if;
    v_subtotal := v_subtotal + v_menu.price * v_qty;
  end loop;
  v_discount := round(v_subtotal * p_discount_percent / 100.0); v_tax := round((v_subtotal - v_discount) * 0.05); v_total := v_subtotal - v_discount + v_tax;
  insert into public.sales(sale_code, subtotal, discount_amount, tax, total, payment_method, channel, status, created_by)
  values (v_sale_code, v_subtotal, v_discount, v_tax, v_total, p_payment_method, 'Kasir', 'Selesai', auth.uid()) returning id into v_sale_id;
  for v_item in select value from jsonb_array_elements(p_items) loop
    select * into v_menu from public.menu_items where id = v_item->>'menu_id';
    insert into public.sale_items(sale_id, menu_id, item_name, unit_price, cost, quantity)
    values (v_sale_id, v_menu.id, v_menu.name, v_menu.price, v_menu.cost, (v_item->>'quantity')::integer);
  end loop;
  return jsonb_build_object('id', v_sale_id, 'sale_code', v_sale_code, 'subtotal', v_subtotal, 'tax', v_tax, 'total', v_total, 'status', 'Selesai');
end; $$;

create or replace function public.create_cashier_order(p_sale_id uuid, p_order_code text, p_table_number text, p_customer_note text default '')
returns jsonb language plpgsql security definer set search_path = public, auth as $$
declare v_sale public.sales%rowtype; v_order_id uuid;
begin
  if not public.has_barmanta_role(array['cashier', 'admin', 'super_admin']) then raise exception 'Akun staf aktif diperlukan'; end if;
  select * into v_sale from public.sales where id = p_sale_id for update;
  if not found or v_sale.channel <> 'Kasir' then raise exception 'Transaksi kasir tidak ditemukan'; end if;
  if v_sale.order_id is not null then
    return jsonb_build_object('id', v_sale.order_id, 'order_code', (select order_code from public.orders where id = v_sale.order_id), 'status', 'Selesai');
  end if;
  if coalesce(p_order_code, '') !~ '^BM-[A-Z0-9-]{1,24}$' then raise exception 'Kode pesanan tidak valid'; end if;
  insert into public.orders(order_code, table_number, status, subtotal, tax, total, payment_method, channel, customer_note)
  values (p_order_code, left(coalesce(nullif(p_table_number, ''), '-'), 8), 'Selesai', v_sale.subtotal, v_sale.tax, v_sale.total, v_sale.payment_method, 'Kasir', left(coalesce(p_customer_note, ''), 160)) returning id into v_order_id;
  insert into public.order_items(order_id, menu_id, item_name, unit_price, cost, quantity)
  select v_order_id, menu_id, item_name, unit_price, cost, quantity from public.sale_items where sale_id = v_sale.id;
  update public.sales set order_id = v_order_id where id = v_sale.id;
  return jsonb_build_object('id', v_order_id, 'order_code', p_order_code, 'status', 'Selesai');
end; $$;

create or replace function public.record_order_sale(p_order_id uuid, p_payment_method text default 'Tunai')
returns jsonb language plpgsql security definer set search_path = public, auth as $$
declare v_order public.orders%rowtype; v_sale public.sales%rowtype; v_sale_code text := 'BM-';
begin
  if not public.has_barmanta_role(array['cashier', 'admin', 'super_admin']) then raise exception 'Akun staf aktif diperlukan'; end if;
  select * into v_order from public.orders where id = p_order_id for update;
  if not found then raise exception 'Pesanan tidak ditemukan'; end if;
  if v_order.status = 'Refund' then raise exception 'Pesanan sudah direfund'; end if;
  select * into v_sale from public.sales where order_id = p_order_id and status = 'Selesai' order by created_at desc limit 1;
  if found then return jsonb_build_object('sale_code', v_sale.sale_code, 'status', v_sale.status); end if;
  v_sale_code := v_sale_code || upper(substr(replace(gen_random_uuid()::text, '-', ''), 1, 7));
  insert into public.sales(sale_code, order_id, subtotal, discount_amount, tax, total, payment_method, channel, status, created_by)
  values (v_sale_code, p_order_id, v_order.subtotal, 0, v_order.tax, v_order.total, coalesce(nullif(p_payment_method, ''), 'Tunai'), coalesce(v_order.channel, 'QR Meja'), 'Selesai', auth.uid()) returning * into v_sale;
  insert into public.sale_items(sale_id, menu_id, item_name, unit_price, cost, quantity)
  select v_sale.id, menu_id, item_name, unit_price, cost, quantity from public.order_items where order_id = p_order_id;
  return jsonb_build_object('sale_code', v_sale.sale_code, 'status', v_sale.status);
end; $$;

-- HPP is internal: public menu reads receive only catalogue columns.
alter table public.menu_items enable row level security;
revoke all on public.menu_items from anon, authenticated;
grant select (id, name, description, price, category, tone, tag, image, featured, available, sort_order, updated_at) on public.menu_items to anon, authenticated;
grant update (name, price, category, description, available, cost, updated_at) on public.menu_items to authenticated;
drop policy if exists "public read available menu" on public.menu_items;
create policy "public read available menu" on public.menu_items for select to anon, authenticated using (available = true);
drop policy if exists "staff read full menu" on public.menu_items;
create policy "staff read full menu" on public.menu_items for select to authenticated using (public.is_barmanta_staff());
drop policy if exists "admins manage menu" on public.menu_items;
create policy "admins manage menu" on public.menu_items for all to authenticated
  using (public.has_barmanta_role(array['admin', 'super_admin']))
  with check (public.has_barmanta_role(array['admin', 'super_admin']));

revoke all on function public.create_table_order(text, jsonb, text) from public;
grant execute on function public.create_table_order(text, jsonb, text) to anon, authenticated;
revoke all on function public.create_table_order(text, jsonb, text, text) from public;
grant execute on function public.create_table_order(text, jsonb, text, text) to anon, authenticated;
revoke all on function public.create_staff_sale(jsonb, text, integer) from public, anon;
grant execute on function public.create_staff_sale(jsonb, text, integer) to authenticated;
revoke all on function public.create_cashier_order(uuid, text, text, text) from public, anon;
grant execute on function public.create_cashier_order(uuid, text, text, text) to authenticated;
revoke all on function public.record_order_sale(uuid, text) from public, anon;
grant execute on function public.record_order_sale(uuid, text) to authenticated;

commit;
