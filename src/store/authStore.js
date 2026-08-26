import { create } from 'zustand';
import { persist } from 'zustand/middleware';

// Real flow: the server issues a JWT on /api/auth/login|signup, stored
// client-side and sent on every request (see server/routes/auth.js).
// There's no backend wired up yet, so this store simulates "being logged
// in" the same way — it just persists the session in the browser instead
// of a token, which is enough for the header, dashboard, and route guards
// to behave like a real logged-in account across refreshes.
export const useAuthStore = create(
  persist(
    (set) => ({
      user: null, // { name, email, role: 'buyer' | 'seller', sellerId? }

      login: (user) => set({ user }),
      logout: () => set({ user: null }),
    }),
    { name: 'muse-auth' }
  )
);
