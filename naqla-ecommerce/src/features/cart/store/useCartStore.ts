import { create } from "zustand";
import { persist } from "zustand/middleware";
import type { Product } from "../../products/types/product";

export interface CartItem {
  id: number;
  title: string;
  price: number;
  discountPercentage?: number;
  thumbnail: string;
  category: string;
  stock: number;
  quantity: number;
}

export interface AddToCartResult {
  added: boolean;
  message: string;
}

interface CartState {
  items: CartItem[];
  itemCount: number;
  addItem: (product: Product, quantity?: number) => AddToCartResult;
  updateQuantity: (productId: number, quantity: number) => void;
  removeItem: (productId: number) => void;
  clearCart: () => void;
}

function computeItemCount(items: CartItem[]): number {
  return items.reduce((sum, item) => sum + item.quantity, 0);
}

export const useCartStore = create<CartState>()(
  persist(
    (set, get) => ({
      items: [],
      itemCount: 0,
      addItem: (product, quantity = 1) => {
        if (product.stock <= 0) {
          return {
            added: false,
            message: "This product is currently out of stock.",
          };
        }

        const safeQty = Math.max(1, Math.floor(quantity));
        const currentItems = get().items;
        const existing = currentItems.find((item) => item.id === product.id);
        const currentQty = existing?.quantity ?? 0;
        const nextQty = currentQty + safeQty;

        if (nextQty > product.stock) {
          const remaining = Math.max(0, product.stock - currentQty);
          return {
            added: false,
            message:
              remaining === 0
                ? `Maximum available stock (${product.stock}) is already in your cart.`
                : `Only ${remaining} more available (stock limit: ${product.stock}).`,
          };
        }

        const nextItems = existing
          ? currentItems.map((item) =>
              item.id === product.id
                ? {
                    ...item,
                    quantity: nextQty,
                    stock: product.stock,
                    discountPercentage: product.discountPercentage,
                  }
                : item,
            )
          : [
              ...currentItems,
              {
                id: product.id,
                title: product.title,
                price: product.price,
                discountPercentage: product.discountPercentage,
                thumbnail: product.thumbnail || product.images[0] || "",
                category: product.category,
                stock: product.stock,
                quantity: safeQty,
              },
            ];

        set({
          items: nextItems,
          itemCount: computeItemCount(nextItems),
        });

        return {
          added: true,
          message: `Added ${safeQty} × ${product.title} to your cart.`,
        };
      },
      updateQuantity: (productId, quantity) => {
        const currentItems = get().items;
        const nextItems = currentItems.map((item) => {
          if (item.id !== productId) return item;
          const clamped = Math.max(
            1,
            Math.min(Math.floor(quantity), Math.max(1, item.stock)),
          );
          return { ...item, quantity: clamped };
        });
        set({
          items: nextItems,
          itemCount: computeItemCount(nextItems),
        });
      },
      removeItem: (productId) => {
        const nextItems = get().items.filter((item) => item.id !== productId);
        set({
          items: nextItems,
          itemCount: computeItemCount(nextItems),
        });
      },
      clearCart: () => set({ items: [], itemCount: 0 }),
    }),
    {
      name: "minta-cart-storage",
      partialize: (state) => ({
        items: state.items,
        itemCount: state.itemCount,
      }),
      merge: (persistedState, currentState) => {
        const persisted = (persistedState ?? {}) as Partial<CartState>;
        const items = Array.isArray(persisted.items)
          ? persisted.items
          : currentState.items;
        return {
          ...currentState,
          items,
          itemCount: computeItemCount(items),
        };
      },
    },
  ),
);
