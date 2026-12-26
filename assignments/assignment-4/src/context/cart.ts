import type { CartItem } from '../types/cart';
import type { Product } from '../types/product';

export function add(items: CartItem[], product: Product): CartItem[] {
  const existing = items.find(item => item.product.id === product.id);
  if (!existing) return [...items, { product, count: 1 }];
  return items.map(item => item === existing ? { ...item, count: item.count + 1 } : item);
}

export function decrement(items: CartItem[], id: string): CartItem[] {
  const match = items.find(item => item.product.id === id);
  if (!match) return items;
  if (match.count === 1) return remove(items, id);
  return items.map(item => item === match ? { ...item, count: item.count - 1 } : item);
}

function linePaise({ product, count }: CartItem) {
  return Math.round(product.price * 100) * count;
}

export function lineAmount(item: CartItem) {
  return linePaise(item) / 100;
}

export function totals(items: CartItem[]) {
  const totalItems = items.reduce((sum, item) => sum + item.count, 0);
  const paise = items.reduce((sum, item) => sum + linePaise(item), 0);
  return { totalItems, totalAmount: paise / 100 };
}

export function remove(items: CartItem[], id: string) {
  return items.filter(item => item.product.id !== id);
}
