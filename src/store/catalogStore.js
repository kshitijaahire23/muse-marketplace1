import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import { products as seedProducts, sellers as seedSellers } from '../data/mockData';

// Products and sellers used to be static imports, which is why "Add
// product" and seller signup silently did nothing — there was nowhere for
// the new data to go. This store is the single source of truth for both,
// seeded from the demo data, persisted to localStorage so a refresh
// doesn't wipe out what you just added.
export const useCatalogStore = create(
  persist(
    (set, get) => ({
      products: seedProducts,
      sellers: seedSellers,

      getProduct: (id) => get().products.find((p) => p._id === id),
      getSeller: (id) => get().sellers.find((s) => s._id === id),

      addProduct: (product) =>
        set((s) => ({ products: [product, ...s.products] })),

      removeProduct: (id) =>
        set((s) => ({ products: s.products.filter((p) => p._id !== id) })),

      addSeller: (seller) =>
        set((s) => ({ sellers: [...s.sellers, seller] })),

      updateSeller: (id, patch) =>
        set((s) => ({
          sellers: s.sellers.map((sel) => (sel._id === id ? { ...sel, ...patch } : sel)),
        })),
    }),
    { name: 'muse-catalog' }
  )
);
