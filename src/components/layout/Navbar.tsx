'use client';

import Link from 'next/link';
import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { 
  Menu, 
  X, 
  Sun, 
  Moon, 
  Home, 
  User, 
  Settings, 
  Bell, 
  MessageCircle, 
  Users, 
  Shield, 
  BarChart3, 
  LogOut, 
  LogIn, 
  UserPlus,
  Bookmark,
  Compass,
  Clock,
  Flag
} from 'lucide-react';
import { useTheme } from 'next-themes';
import { useAuth } from '@/hooks/useAuth';

export function Navbar() {
  const router = useRouter();
  const { user, logout, isAuthenticated } = useAuth();
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const { theme, setTheme, resolvedTheme } = useTheme();
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  const toggleTheme = () => {
    setTheme(theme === 'dark' ? 'light' : 'dark');
  };

  const isDark = mounted ? (theme === 'dark' || resolvedTheme === 'dark') : false;

  const handleLogout = () => {
    logout();
    router.push('/login');
    setIsMenuOpen(false);
  };

  // Navigation links for authenticated users
  const navLinks = isAuthenticated ? [
    { href: '/user/feed', icon: Home, label: 'Feed' },
    { href: '/user/explore', icon: Compass, label: 'Explore' },
    { href: '/user/stories', icon: Clock, label: 'Stories' },
    { href: '/user/notifications', icon: Bell, label: 'Notifications', badge: true },
    { href: '/user/chat', icon: MessageCircle, label: 'Chat' },
    { href: '/user/bookmarks', icon: Bookmark, label: 'Saved' },
    { href: '/user/profile', icon: User, label: 'Profile' },
    { href: '/user/settings', icon: Settings, label: 'Settings' },
  ] : [];

  // Role-based admin/moderator links
  if (isAuthenticated) {
    if (user?.role === 'ADMIN') {
      navLinks.push({ href: '/admin/analytics', icon: BarChart3, label: 'Admin' });
    } else if (user?.role === 'MODERATOR') {
      navLinks.push({ href: '/moderator/reports', icon: Shield, label: 'Moderate' });
    }
  }

  return (
    <nav className="glass-nav transition-colors duration-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <Link href={isAuthenticated ? '/user/feed' : '/'} className="flex items-center gap-2 group">
            <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-purple-500 to-purple-700 flex items-center justify-center transform transition-transform group-hover:scale-105">
              <span className="text-white font-bold text-xl">V</span>
            </div>
            <span className="text-2xl font-bold gradient-text">Vibe</span>
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center gap-4 lg:gap-6">
            {/* Authenticated User Links */}
            {isAuthenticated && navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className="flex items-center gap-1.5 text-secondary hover:text-primary transition-colors relative"
              >
                <link.icon className="w-4 h-4" />
                <span className="text-sm hidden lg:inline">{link.label}</span>
                {link.badge && (
                  <span className="absolute -top-1 -right-1 w-2 h-2 bg-red-500 rounded-full" />
                )}
              </Link>
            ))}

            {/* Theme Toggle */}
            <button
              onClick={toggleTheme}
              className="p-2 rounded-lg bg-secondary hover:bg-card border border-color transition-colors"
              aria-label="Toggle theme"
            >
              {mounted && isDark ? (
                <Sun className="w-5 h-5 text-yellow-400" />
              ) : mounted ? (
                <Moon className="w-5 h-5 text-purple-600" />
              ) : (
                <div className="w-5 h-5" />
              )}
            </button>

            {/* Auth Buttons */}
            {isAuthenticated ? (
              <button
                onClick={handleLogout}
                className="flex items-center gap-1.5 text-secondary hover:text-red-500 transition-colors"
              >
                <LogOut className="w-4 h-4" />
                <span className="text-sm hidden lg:inline">Logout</span>
              </button>
            ) : (
              <>
                <Link href="/login" className="flex items-center gap-1.5 text-secondary hover:text-primary transition-colors">
                  <LogIn className="w-4 h-4" />
                  <span className="text-sm hidden lg:inline">Log In</span>
                </Link>
                <Link href="/register">
                  <button className="px-5 py-2 bg-gradient-to-r from-purple-500 to-purple-700 text-white font-medium rounded-lg hover:shadow-lg hover:shadow-purple-500/25 transition-all flex items-center gap-1.5">
                    <UserPlus className="w-4 h-4" />
                    <span className="hidden sm:inline">Get Started</span>
                  </button>
                </Link>
              </>
            )}
          </div>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setIsMenuOpen(!isMenuOpen)}
            className="md:hidden p-2 rounded-lg bg-secondary hover:bg-card border border-color transition-colors"
          >
            {isMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>

        {/* Mobile Menu */}
        {isMenuOpen && (
          <div className="md:hidden py-4 border-t border-color space-y-2">
            {isAuthenticated ? (
              <>
                {navLinks.map((link) => (
                  <Link
                    key={link.href}
                    href={link.href}
                    className="flex items-center gap-3 px-3 py-2.5 rounded-lg hover:bg-secondary transition-colors"
                    onClick={() => setIsMenuOpen(false)}
                  >
                    <link.icon className="w-5 h-5 text-secondary" />
                    <span className="text-primary">{link.label}</span>
                    {link.badge && (
                      <span className="ml-auto w-2 h-2 bg-red-500 rounded-full" />
                    )}
                  </Link>
                ))}
                <div className="flex items-center gap-3 px-3 py-2.5 border-t border-color mt-2 pt-4">
                  <button
                    onClick={toggleTheme}
                    className="p-2 rounded-lg bg-secondary hover:bg-card border border-color transition-colors"
                    aria-label="Toggle theme"
                  >
                    {mounted && isDark ? (
                      <Sun className="w-5 h-5 text-yellow-400" />
                    ) : mounted ? (
                      <Moon className="w-5 h-5 text-purple-600" />
                    ) : (
                      <div className="w-5 h-5" />
                    )}
                  </button>
                  <button
                    onClick={handleLogout}
                    className="flex items-center gap-2 text-secondary hover:text-red-500 transition-colors"
                  >
                    <LogOut className="w-5 h-5" />
                    <span>Logout</span>
                  </button>
                </div>
              </>
            ) : (
              <>
                <Link href="/login" className="flex items-center gap-3 px-3 py-2.5 rounded-lg hover:bg-secondary transition-colors" onClick={() => setIsMenuOpen(false)}>
                  <LogIn className="w-5 h-5 text-secondary" />
                  <span className="text-primary">Log In</span>
                </Link>
                <Link href="/register" className="flex items-center gap-3 px-3 py-2.5 rounded-lg hover:bg-secondary transition-colors" onClick={() => setIsMenuOpen(false)}>
                  <UserPlus className="w-5 h-5 text-secondary" />
                  <span className="text-primary">Get Started</span>
                </Link>
                <div className="px-3 py-2.5 border-t border-color mt-2 pt-4">
                  <button
                    onClick={toggleTheme}
                    className="p-2 rounded-lg bg-secondary hover:bg-card border border-color transition-colors"
                    aria-label="Toggle theme"
                  >
                    {mounted && isDark ? (
                      <Sun className="w-5 h-5 text-yellow-400" />
                    ) : mounted ? (
                      <Moon className="w-5 h-5 text-purple-600" />
                    ) : (
                      <div className="w-5 h-5" />
                    )}
                  </button>
                </div>
              </>
            )}
          </div>
        )}
      </div>
    </nav>
  );
}
