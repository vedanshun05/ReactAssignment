export type Product = {
  id: string;
  categoryId: string;
  name: string;
  price: number;
  quantity: string;
  image: string;
};

export const products: Product[] = [
  {
    id: 'ruled-notebook',
    categoryId: 'lecture-supplies',
    name: 'A5 Ruled Notebook',
    price: 79,
    quantity: '120 pages',
    image: 'ruled-notebook',
  },
  {
    id: 'gel-pens',
    categoryId: 'lecture-supplies',
    name: 'Black Gel Pen Set',
    price: 65,
    quantity: '3 pens · 0.5 mm',
    image: 'gel-pens',
  },
  {
    id: 'roasted-chana',
    categoryId: 'between-class-snacks',
    name: 'Roasted Chana Cup',
    price: 35,
    quantity: '65 g',
    image: 'roasted-chana',
  },
  {
    id: 'peanut-chikki',
    categoryId: 'between-class-snacks',
    name: 'Peanut Chikki Pack',
    price: 45,
    quantity: '4 pieces · 80 g',
    image: 'peanut-chikki',
  },
  {
    id: 'index-cards',
    categoryId: 'study-desk',
    name: 'Ruled Index Cards',
    price: 50,
    quantity: '50 cards',
    image: 'index-cards',
  },
  {
    id: 'sticky-tabs',
    categoryId: 'study-desk',
    name: 'Sticky Page Tabs',
    price: 59,
    quantity: '5 colours',
    image: 'sticky-tabs',
  },
  {
    id: 'steel-bottle',
    categoryId: 'refill-essentials',
    name: 'Steel Water Bottle',
    price: 349,
    quantity: '650 mL',
    image: 'steel-bottle',
  },
  {
    id: 'bottle-brush',
    categoryId: 'refill-essentials',
    name: 'Bottle Cleaning Brush',
    price: 99,
    quantity: '1 brush · 27 cm',
    image: 'bottle-brush',
  },
];
