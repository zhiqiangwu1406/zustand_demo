type CartItem = { id: number; name: string; price: number };

export type CartStore = {
  cart: CartItem[];
  addToCart: (prod: CartItem) => void;
  clearCart: () => void;
};
