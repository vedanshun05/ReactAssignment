-- Run as the project owner. The test rows are rolled back.
begin;

do $$
declare
  first_id integer;
  second_id integer;
begin
  insert into public.category (name, image)
  values ('A6 constraint test category', 'https://example.com/category.jpg')
  returning id into first_id;

  insert into public.category (name, image)
  values ('A6 second constraint test category', 'https://example.com/second.jpg')
  returning id into second_id;

  if first_id is null or second_id is null or first_id = second_id then
    raise exception 'Expected distinct generated category IDs';
  end if;
  raise notice 'PASS: generated category IDs are present and distinct';

  begin
    insert into public.category (name, image) values (null, 'https://example.com/category.jpg');
    raise exception 'Expected a NOT NULL violation';
  exception when not_null_violation then
    raise notice 'PASS: a required category name cannot be null';
  end;

  begin
    insert into public.category (name, image)
    values ('A6 constraint test category', 'https://example.com/duplicate.jpg');
    raise exception 'Expected a unique category name violation';
  exception when unique_violation then
    raise notice 'PASS: duplicate category names are rejected';
  end;

  begin
    insert into public.products (name, image, quantity, price, category_id)
    values ('A6 negative price', 'https://example.com/product.jpg', '1 item', -1, first_id);
    raise exception 'Expected a negative price violation';
  exception when check_violation then
    raise notice 'PASS: negative prices are rejected';
  end;

  begin
    insert into public.products (name, image, quantity, price, category_id)
    values ('A6 missing category', 'https://example.com/product.jpg', '1 item', 1, null);
    raise exception 'Expected a NOT NULL violation';
  exception when not_null_violation then
    raise notice 'PASS: a product requires a category';
  end;

  begin
    insert into public.products (name, image, quantity, price, category_id)
    values ('A6 orphan', 'https://example.com/product.jpg', '1 item', 1, -1);
    raise exception 'Expected a foreign key violation';
  exception when foreign_key_violation then
    raise notice 'PASS: an unknown category is rejected';
  end;

  insert into public.products (name, image, quantity, price, category_id)
  values ('A6 valid product', 'https://example.com/product.jpg', '1 item', 1, first_id);

  begin
    delete from public.category where id = first_id;
    raise exception 'Expected a restricted category deletion';
  exception when foreign_key_violation then
    raise notice 'PASS: a referenced category cannot be deleted';
  end;
end;
$$;

select relname as table_name, relrowsecurity as rls_enabled
from pg_class
where oid in ('public.category'::regclass, 'public.products'::regclass)
order by relname;

rollback;
