import { create } from 'zustand';
import { getMe } from '@/services/authService';

const useAuthStore = create((set) => ({
  admin: null,
  loading: true,
  setAdmin: (admin) => set({ admin, loading: false }),
  checkAuth: async () => {
    try {
      const res = await getMe();
      set({ admin: res.data, loading: false });
    } catch {
      set({ admin: null, loading: false });
    }
  },
  logout: () => {
    set({ admin: null });
  },
}));

export default useAuthStore;
