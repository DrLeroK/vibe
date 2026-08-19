import { create } from 'zustand';
import { devtools, persist } from 'zustand/middleware';
import { createAuthSlice, AuthSlice } from './slices/authSlice';
import { createThemeSlice, ThemeSlice } from './slices/themeSlice';
import {
  createNotificationSlice,
  NotificationSlice,
} from './slices/notificationSlice';

type StoreState = AuthSlice & ThemeSlice & NotificationSlice;

export const useStore = create<StoreState>()(
  devtools(
    persist(
      (...args) => ({
        ...createAuthSlice(...args),
        ...createThemeSlice(...args),
        ...createNotificationSlice(...args),
      }),
      {
        name: 'vibe-store',
        partialize: (state) => ({
          user: state.user,
          token: state.token,
          isAuthenticated: state.isAuthenticated,
          theme: state.theme,
        }),
      }
    )
  )
);

// Re-export individual stores for convenience
export { useStore as useAuthStore } from './index';
export { useStore as useThemeStore } from './index';
export { useStore as useNotificationStore } from './index';
