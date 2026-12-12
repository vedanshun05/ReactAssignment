-- All categories and all products.
select id, name, image, created_at from public.category order by id;
select id, name, image, quantity, price, category_id from public.products order by id;

-- Products in one selected category, using its actual generated ID.
select id, name, quantity, price
from public.products
where category_id = (select id from public.category where name = 'Lecture Supplies')
order by name;

-- A case-insensitive partial name.
select id, name, price from public.products where name ilike '%bOtTlE%' order by name;

-- Products below ₹100, then the full catalogue sorted by ascending price.
select id, name, price from public.products where price < 100 order by price, name;
select id, name, price from public.products order by price, name;

-- Product and category names.
select p.name as product, c.name as category, p.price
from public.products p
join public.category c on c.id = p.category_id
order by c.name, p.name;

-- Count rows on the product side so a category without products has a count of zero.
select c.name, count(p.id) as product_count
from public.category c
left join public.products p on p.category_id = c.id
group by c.id, c.name
order by c.name;

-- A single-image update. The category/product name pair is unique.
begin;
update public.products
set image = 'https://placehold.co/640x640/F3E9D4/164939.jpg?text=Graph+Paper+Pad'
where category_id = (select id from public.category where name = 'Lecture Supplies')
  and name = 'Graph Paper Pad'
returning id, name, image;

select id, name, image
from public.products
where category_id = (select id from public.category where name = 'Lecture Supplies')
  and name = 'Graph Paper Pad';
commit;
