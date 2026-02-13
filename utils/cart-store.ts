import { create } from 'zustand';
import { CartItem } from '@/types';

interface CartStore {
  items: CartItem[];
  totalItems: number;
  totalPrice: number;
  addItem: (item: CartItem) => void;
  removeItem: (productId: string) => void;
  updateQuantity: (productId: string, quantity: number) => void;
  clearCart: () => void;
  calculateTotals: () => void;
}

export const useCart = create<CartStore>((set) => ({
  items: [],
  totalItems: 0,
  totalPrice: 0,

  addItem: (item: CartItem) =>
    set((state) => {
      const existingItem = state.items.find((i) => i.productId === item.productId);

      if (existingItem) {
        const updatedItems = state.items.map((i) =>
          i.productId === item.productId
            ? { ...i, quantity: i.quantity + item.quantity }
            : i
        );
        return { items: updatedItems };
      }

      return { items: [...state.items, item] };
    }),

  removeItem: (productId: string) =>
    set((state) => ({
      items: state.items.filter((item) => item.productId !== productId),
    })),

  updateQuantity: (productId: string, quantity: number) =>
    set((state) => ({
      items: state.items
        .map((item) =>
          item.productId === productId ? { ...item, quantity } : item
        )
        .filter((item) => item.quantity > 0),
    })),

  clearCart: () => set({ items: [], totalItems: 0, totalPrice: 0 }),

  calculateTotals: () =>
    set((state) => {
      const totalItems = state.items.reduce((sum, item) => sum + item.quantity, 0);
      const totalPrice = state.items.reduce(
        (sum, item) => sum + item.price * item.quantity,
        0
      );

      return { totalItems, totalPrice };
    }),
}));
