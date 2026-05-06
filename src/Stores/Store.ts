import { create } from "zustand";
import type { CartStore } from "../Types/Cart";

export const useCartStore = create<CartStore>((set) => ({
  cart: [],
  addToCart: (prod) => set((state) => ({ cart: [...state.cart, prod] })),
  clearCart: () => set(() => ({ cart: [] })),
}));
