import { createContext, useCallback, useContext, useState, type ReactNode } from 'react';

import type { CartItem } from '@/types/cart';
import type { Product } from '@/types/product';
import { add, decrement, remove, totals } from './cart';

type Cart = {
  cartItems: CartItem[];
  totalItems: number;
  totalAmount: number;
  removeFromCart: (productId: string) => void;
  clearCart: () => void;
  addToCart: (product: Product) => void;
  decrementQuantity: (productId: string) => void;
  getProductCount: (productId: string) => number;
};

const CartContext = createContext<Cart | null>(null);

export function CartProvider({ children }: { children: ReactNode }) {
  const [cartItems, setCartItems] = useState<CartItem[]>([]);
  const clearCart = useCallback(() => setCartItems([]), []);
  const value: Cart = {
    cartItems,
    removeFromCart: id => setCartItems(items => remove(items, id)),
    clearCart,
    ...totals(cartItems),
    addToCart: product => setCartItems(items => add(items, product)),
    decrementQuantity: id => setCartItems(items => decrement(items, id)),
    getProductCount: id => cartItems.find(item => item.product.id === id)?.count ?? 0,
  };
  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
}

export function useCart() {
  const cart = useContext(CartContext);
  if (!cart) throw new Error('useCart requires CartProvider');
  return cart;
}
