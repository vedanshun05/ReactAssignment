export type Product = {
  id: string;
  name: string;
  image: string;
  category_id: string;
  quantity: string;
  price: number;
};

export type ProductRow = Omit<Product, 'id' | 'category_id' | 'price'> & {
  id: number;
  category_id: number;
  price: number | string;
};
