import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import { User } from '@/types';
import { setCookie, deleteCookie } from 'cookies-next';

interface AuthState {
  user: User | null;
  token: string | null;
  isAuthenticated: boolean;
  isLoading: boolean;
  login: (user: User, token: string) => void;
  logout: () => void;
  setUser: (user: User) => void;
  setLoading: (loading: boolean) => void;
}

export const useAuthStore = create<AuthState>()(
  persist(
    (set) => ({
      user: null,
      token: null,
      isAuthenticated: false,
      isLoading: false,
      login: (user, token) => {
        setCookie('vibe-token', token, { maxAge: 60 * 60 * 24 * 7 });
        setCookie('vibe-user', JSON.stringify(user), { maxAge: 60 * 60 * 24 * 7 });
        set({ user, token, isAuthenticated: true });
      },
      logout: () => {
        deleteCookie('vibe-token');
        deleteCookie('vibe-user');
        set({ user: null, token: null, isAuthenticated: false });
      },
      setUser: (user) => set({ user }),
      setLoading: (isLoading) => set({ isLoading }),
    }),
    {
      name: 'vibe-auth',
    }
  )
);
