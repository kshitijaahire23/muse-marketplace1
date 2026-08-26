import { create } from 'zustand';
import { useCatalogStore } from './catalogStore';

// Cart is the core wedge: items can belong to any number of independent
// sellers, but the shopper sees one cart and pays once. At checkout,
// server/routes/checkout.js splits this into one Stripe PaymentIntent
// with per-seller transfers via Stripe Connect (see server README notes).

export const useCartStore = create((set, get) => ({
  isOpen: false,
  items: [], // { productId, qty }

  toggleCart: () => set((s) => ({ isOpen: !s.isOpen })),
  closeCart: () => set({ isOpen: false }),

  addItem: (productId) =>
    set((s) => {
      const existing = s.items.find((i) => i.productId === productId);
      if (existing) {
        return {
          items: s.items.map((i) =>
            i.productId === productId ? { ...i, qty: i.qty + 1 } : i
          ),
          isOpen: true,
        };
      }
      return { items: [...s.items, { productId, qty: 1 }], isOpen: true };
    }),

  removeItem: (productId) =>
    set((s) => ({ items: s.items.filter((i) => i.productId !== productId) })),

  updateQty: (productId, qty) =>
    set((s) => ({
      items: s.items
        .map((i) => (i.productId === productId ? { ...i, qty } : i))
        .filter((i) => i.qty > 0),
    })),

  clear: () => set({ items: [] }),

  count: () => get().items.reduce((sum, i) => sum + i.qty, 0),

  // Groups cart lines by seller — this is what the Cart & Checkout pages
  // render, so shoppers always see "who" they're buying each item from.
  groupedBySeller: () => {
    const groups = {};
    for (const item of get().items) {
      const product = useCatalogStore.getState().getProduct(item.productId);
      if (!product) continue;
      const seller = useCatalogStore.getState().getSeller(product.sellerId);
      if (!groups[product.sellerId]) {
        groups[product.sellerId] = { seller, lines: [], subtotal: 0 };
      }
      const unitPrice = product.onSale ? product.salePrice : product.price;
      const lineTotal = unitPrice * item.qty;
      groups[product.sellerId].lines.push({ product, qty: item.qty, lineTotal });
      groups[product.sellerId].subtotal += lineTotal;
    }
    return Object.values(groups);
  },

  total: () => {
    return get()
      .items.reduce((sum, i) => {
        const product = useCatalogStore.getState().getProduct(i.productId);
        if (!product) return sum;
        const unitPrice = product.onSale ? product.salePrice : product.price;
        return sum + unitPrice * i.qty;
      }, 0);
  },
}));
