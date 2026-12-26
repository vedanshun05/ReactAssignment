import type { CartItem } from '../types/cart';
import type { Product } from '../types/product';

export function add(items: CartItem[], product: Product): CartItem[] {
  const existing = items.find(item => item.product.id === product.id);
  if (!existing) return [...items, { product, count: 1 }];
  return items.map(item => item === existing ? { ...item, count: item.count + 1 } : item);
}
