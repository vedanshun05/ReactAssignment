begin;

create table public.category (
  id integer generated always as identity primary key,
  name text not null unique,
  image text not null check (image like 'https://%'),
  created_at timestamptz not null default now()
);

create table public.products (
  id integer generated always as identity primary key,
  name text not null,
  image text not null check (image like 'https://%'),
  quantity text not null,
  price numeric(10, 2) not null check (price >= 0 and price <> 'NaN'::numeric),
  category_id integer not null references public.category (id) on delete restrict,
  unique (category_id, name)
);

alter table public.category enable row level security;
alter table public.products enable row level security;

-- Keep access explicit on projects that still grant public tables by default.
revoke all on table public.category, public.products from public, anon, authenticated;
revoke all on sequence public.category_id_seq, public.products_id_seq
  from public, anon, authenticated;

commit;
