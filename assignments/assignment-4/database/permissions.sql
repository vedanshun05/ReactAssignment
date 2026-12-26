-- Inspect the two tables' current policies before applying changes.
select tablename, policyname, roles, cmd, qual
from pg_policies
where schemaname = 'public' and tablename in ('category', 'products')
order by tablename, policyname;

begin;

grant usage on schema public to anon, authenticated;
revoke all on table public.category, public.products from public, anon, authenticated;
grant select on table public.category, public.products to anon, authenticated;

alter table public.category enable row level security;
alter table public.products enable row level security;

drop policy if exists catalogue_category_read on public.category;
create policy catalogue_category_read on public.category
  for select to anon, authenticated using (true);

drop policy if exists catalogue_products_read on public.products;
create policy catalogue_products_read on public.products
  for select to anon, authenticated using (true);

commit;
