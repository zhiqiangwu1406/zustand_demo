import { create } from "zustand";
import type { counterStoreType } from "../Types/Type";

const useCounterStore = create<counterStoreType>((set) => ({
  count: 0,
  increment: () => set((state) => ({ count: state.count + 1 })),
  decrement: () => set((state) => ({ count: state.count - 1 })),
  zeroTrap: () => set((state) => ({ count: (state.count = 0) })),
}));

export default useCounterStore;
