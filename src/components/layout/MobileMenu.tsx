'use client';

import { useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { 
  Menu, 
  X, 
  User, 
  Settings, 
  Bookmark, 
  Clock, 
  Heart,
  LogOut,
  Sun,
  Moon
} from 'lucide-react';
import { useAuth } from '@/hooks/useAuth';
import { useTheme } from 'next-themes';
import { useEffect } from 'react';

export function MobileMenu() {
  const { user, logout } = useAuth();
  const { theme, setTheme } = useTheme();
  const [isOpen, setIsOpen] = useState(false);
  const [mounted, setMounted] = useState(false);
  const pathname = usePathname();

  useEffect(() => {
    setMounted(true);
  }, []);

  const toggleMenu = () => setIsOpen(!isOpen);
  const closeMenu = () => setIsOpen(false);

  // Items that are NOT in the bottom nav
  const menuItems = [
    { href: '/user/profile', icon: User, label: 'Profile' },
    { href: '/user/bookmarks', icon: Bookmark, label: 'Saved' },
    { href: '/user/stories', icon: Clock, label: 'Stories' },
    { href: '/user/notifications', icon: Heart, label: 'Notifications' },
    { href: '/user/settings', icon: Settings, label: 'Settings' },
  ];

  return (
    <>
      {/* Hamburger Button - Top-Right */}
      <button
        onClick={toggleMenu}
        className="md:hidden fixed top-4 right-4 z-50 p-2 rounded-lg bg-card border border-color shadow-lg hover:bg-secondary transition-colors"
        aria-label="Toggle menu"
      >
        {isOpen ? <X className="w-6 h-6 text-primary" /> : <Menu className="w-6 h-6 text-primary" />}
      </button>

      {/* Overlay */}
      {isOpen && (
        <div
          className="md:hidden fixed inset-0 z-40 bg-black/50 backdrop-blur-sm"
          onClick={closeMenu}
        />
      )}

      {/* Dropdown Menu - Slides from Right */}
      <div
        className={`md:hidden fixed top-0 right-0 z-40 w-[280px] h-full bg-card border-l border-color shadow-2xl transform transition-transform duration-300 ease-in-out ${
          isOpen ? 'translate-x-0' : 'translate-x-full'
        }`}
      >
        {/* Header */}
        <div className="flex items-center gap-3 p-4 border-b border-color">
          <div className="w-10 h-10 rounded-full bg-gradient-to-br from-purple-500 to-purple-700 flex items-center justify-center text-white font-bold text-lg flex-shrink-0">
            {user?.fullName?.charAt(0) || 'V'}
          </div>
          <div className="flex-1 min-w-0">
            <p className="font-semibold text-primary truncate">{user?.fullName}</p>
            <p className="text-sm text-secondary truncate">@{user?.username}</p>
          </div>
          <button
            onClick={closeMenu}
            className="p-1 rounded-lg hover:bg-secondary transition-colors"
          >
            <X className="w-5 h-5 text-secondary" />
          </button>
        </div>

        {/* Menu Items */}
        <nav className="flex-1 overflow-y-auto py-4 px-3 space-y-1">
          {menuItems.map((item) => {
            const isActive = pathname === item.href || pathname?.startsWith(item.href + '/');
            return (
              <Link
                key={item.href}
                href={item.href}
                onClick={closeMenu}
                className={`flex items-center gap-4 px-3 py-3 rounded-xl transition-all ${
                  isActive 
                    ? 'bg-purple-500/10 text-purple-500 font-semibold' 
                    : 'text-secondary hover:bg-secondary hover:text-primary'
                }`}
              >
                <item.icon className={`w-5 h-5 flex-shrink-0 ${isActive ? 'text-purple-500' : ''}`} />
                <span className="text-sm">{item.label}</span>
              </Link>
            );
          })}

          {/* Divider */}
          <div className="my-2 border-t border-color" />

          {/* Theme Toggle */}
          <button
            onClick={() => {
              setTheme(theme === 'dark' ? 'light' : 'dark');
              closeMenu();
            }}
            className="w-full flex items-center gap-4 px-3 py-3 rounded-xl text-secondary hover:bg-secondary hover:text-primary transition-all"
          >
            {mounted && theme === 'dark' ? (
              <>
                <Sun className="w-5 h-5 flex-shrink-0" />
                <span className="text-sm">Light Mode</span>
              </>
            ) : (
              <>
                <Moon className="w-5 h-5 flex-shrink-0" />
                <span className="text-sm">Dark Mode</span>
              </>
            )}
          </button>

          {/* Logout */}
          <button
            onClick={() => {
              logout();
              closeMenu();
            }}
            className="w-full flex items-center gap-4 px-3 py-3 rounded-xl text-secondary hover:bg-red-500/10 hover:text-red-500 transition-all"
          >
            <LogOut className="w-5 h-5 flex-shrink-0" />
            <span className="text-sm">Logout</span>
          </button>
        </nav>

        {/* Footer */}
        <div className="p-4 border-t border-color">
          <p className="text-xs text-secondary text-center">Vibe v1.0</p>
        </div>
      </div>
    </>
  );
}
