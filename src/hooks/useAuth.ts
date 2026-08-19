'use client';

import { useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { useAuthStore } from '@/lib/store/authStore';
import { authApi } from '@/lib/api/endpoints';
import { getCookie } from 'cookies-next';

export function useAuth() {
  const router = useRouter();
  const { user, token, isAuthenticated, login, logout, setUser, setLoading, isLoading } = useAuthStore();

  useEffect(() => {
    const initAuth = async () => {
      const storedToken = getCookie('vibe-token');
      const storedUser = getCookie('vibe-user');

      if (storedToken && storedUser) {
        try {
          const response = await authApi.getMe();
          setUser(response.data);
        } catch (error) {
          logout();
        }
      }
    };

    initAuth();
  }, []);

  const loginUser = async (emailOrUsername: string, password: string) => {
    setLoading(true);
    try {
      const response = await authApi.login({ emailOrUsername, password });
      login(response.data.user, response.data.token);
      return { success: true, user: response.data.user };
    } catch (error: any) {
      return { success: false, error: error.message || 'Login failed' };
    } finally {
      setLoading(false);
    }
  };

  const registerUser = async (data: { email: string; username: string; password: string; fullName: string }) => {
    setLoading(true);
    try {
      const response = await authApi.register(data);
      // Don't auto-login after registration
      // Just return success and let the user navigate to login
      return { success: true, user: response.data.user };
    } catch (error: any) {
      return { success: false, error: error.message || 'Registration failed' };
    } finally {
      setLoading(false);
    }
  };

  const logoutUser = () => {
    logout();
    router.push('/login');
  };

  return {
    user,
    token,
    isAuthenticated,
    isLoading,
    login: loginUser,
    register: registerUser,
    logout: logoutUser,
    isAdmin: user?.role === 'ADMIN',
    isModerator: user?.role === 'MODERATOR' || user?.role === 'ADMIN',
    isUser: user?.role === 'USER',
  };
}
