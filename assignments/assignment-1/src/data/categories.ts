export type Category = {
  id: string;
  name: string;
  image: string;
};

export const categories: Category[] = [
  { id: 'lecture-supplies', name: 'Lecture Supplies', image: 'lecture-supplies' },
  { id: 'between-class-snacks', name: 'Between-Class Snacks', image: 'between-class-snacks' },
  { id: 'study-desk', name: 'Study Desk', image: 'study-desk' },
  { id: 'refill-essentials', name: 'Refill Essentials', image: 'refill-essentials' },
];
