begin;

-- Existing photos are pinned to the Week 2 commit. New items use temporary JPEGs.
insert into public.category (name, image)
select name, image
from (values
  ('Lecture Supplies', 'https://raw.githubusercontent.com/vedanshun05/ReactAssignment/b2a1794894833ae2086ac871e7c9a770f585ab72/assignments/assignment-1/assets/catalog/lecture-supplies.jpg'),
  ('Between-Class Snacks', 'https://raw.githubusercontent.com/vedanshun05/ReactAssignment/b2a1794894833ae2086ac871e7c9a770f585ab72/assignments/assignment-1/assets/catalog/between-class-snacks.jpg'),
  ('Study Desk', 'https://raw.githubusercontent.com/vedanshun05/ReactAssignment/b2a1794894833ae2086ac871e7c9a770f585ab72/assignments/assignment-1/assets/catalog/study-desk.jpg'),
  ('Refill Essentials', 'https://raw.githubusercontent.com/vedanshun05/ReactAssignment/b2a1794894833ae2086ac871e7c9a770f585ab72/assignments/assignment-1/assets/catalog/refill-essentials.jpg'),
  ('Residence Essentials', 'https://placehold.co/640x440/E6F1EB/164939.jpg?text=Residence+Essentials')
) as seed(name, image)
on conflict (name) do nothing;

with campus_products (category_name, name, quantity, price, photo) as (
  values
    ('Lecture Supplies', 'A5 Ruled Notebook', '120 pages', 79, 'ruled-notebook'),
    ('Lecture Supplies', 'Black Gel Pen Set', '3 pens · 0.5 mm', 65, 'gel-pens'),
    ('Lecture Supplies', 'Graph Paper Pad', '40 A4 sheets · 5 mm grid', 89, null),
    ('Between-Class Snacks', 'Roasted Chana Cup', '65 g', 35, 'roasted-chana'),
    ('Between-Class Snacks', 'Peanut Chikki Pack', '4 pieces · 80 g', 45, 'peanut-chikki'),
    ('Between-Class Snacks', 'Lemon Electrolyte Sachets', '3 sachets · 6 g each', 48, null),
    ('Study Desk', 'Ruled Index Cards', '50 cards', 50, 'index-cards'),
    ('Study Desk', 'Sticky Page Tabs', '5 colours', 59, 'sticky-tabs'),
    ('Study Desk', 'Foldable Book Stand', '1 stand · 6 angles', 229, null),
    ('Refill Essentials', 'Steel Water Bottle', '650 mL', 349, 'steel-bottle'),
    ('Refill Essentials', 'Bottle Cleaning Brush', '1 brush · 27 cm', 99, 'bottle-brush'),
    ('Refill Essentials', 'Silicone Bottle Gasket Set', '2 rings · 44 mm', 55, null),
    ('Residence Essentials', 'Cotton Laundry Bag', '1 drawstring bag · 35 L', 179, null),
    ('Residence Essentials', 'Removable Wall Hooks', '4 hooks · 1 kg each', 95, null),
    ('Residence Essentials', 'Desk Cable Clips', '6 adhesive clips', 89, null)
)
insert into public.products (name, image, quantity, price, category_id)
select
  seed.name,
  case when seed.photo is null
    then 'https://placehold.co/640x640/E6F1EB/164939.jpg?text=' || replace(seed.name, ' ', '+')
    else 'https://raw.githubusercontent.com/vedanshun05/ReactAssignment/b2a1794894833ae2086ac871e7c9a770f585ab72/assignments/assignment-1/assets/catalog/' || seed.photo || '.jpg'
  end,
  seed.quantity,
  seed.price,
  category.id
from campus_products as seed
join public.category on category.name = seed.category_name
on conflict (category_id, name) do nothing;

commit;
