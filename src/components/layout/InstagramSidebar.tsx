'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { 
  Home, 
  Compass, 
  Heart, 
  MessageCircle, 
  User,
  LogOut,
  Moon,
  Sun,
  Settings,
  Clock,
  Bookmark
} from 'lucide-react';
import { useAuth } from '@/hooks/useAuth';
import { useTheme } from 'next-themes';
import { useEffect, useState } from 'react';

export function InstagramSidebar() {
  const pathname = usePathname();
  const { user, logout } = useAuth();
  const { theme, setTheme } = useTheme();
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  const navItems = [
    { href: '/user/feed', icon: Home, label: 'Home' },
    { href: '/user/explore', icon: Compass, label: 'Explore' },
    { href: '/user/notifications', icon: Heart, label: 'Notifications' },
    { href: '/user/chat', icon: MessageCircle, label: 'Messages' },
    { href: '/user/stories', icon: Clock, label: 'Stories' },
    { href: '/user/bookmarks', icon: Bookmark, label: 'Saved' },
    { href: '/user/profile', icon: User, label: 'Profile' },
    { href: '/user/settings', icon: Settings, label: 'Settings' },
  ];

  const isActive = (href: string) => pathname === href || pathname?.startsWith(href + '/');

  return (
    <>
      {/* Desktop Sidebar - Hidden on mobile */}
      <aside className="hidden md:flex fixed left-0 top-0 h-full w-[72px] lg:w-[244px] bg-card border-r border-color flex-col z-40 transition-all duration-300">
        {/* Logo */}
        <div className="flex items-center justify-center lg:justify-start h-16 px-4 border-b border-color">
          <Link href="/user/feed" className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-purple-500 to-purple-700 flex items-center justify-center text-white font-bold text-lg flex-shrink-0">
              V
            </div>
            <span className="hidden lg:block text-xl font-bold gradient-text">Vibe</span>
          </Link>
        </div>

        {/* Navigation */}
        <nav className="flex-1 overflow-y-auto py-4 px-2 space-y-1">
          {navItems.map((item) => {
            const active = isActive(item.href);
            return (
              <Link
                key={item.href}
                href={item.href}
                className={`flex items-center gap-4 px-3 py-3 rounded-xl transition-all ${
                  active 
                    ? 'bg-purple-500/10 text-purple-500 font-semibold' 
                    : 'text-secondary hover:bg-secondary hover:text-primary'
                }`}
              >
                <item.icon className={`w-6 h-6 flex-shrink-0 ${active ? 'text-purple-500' : ''}`} />
                <span className="hidden lg:inline text-sm">{item.label}</span>
              </Link>
            );
          })}
        </nav>

        {/* Bottom Actions */}
        <div className="border-t border-color p-2 space-y-1">
          <button
            onClick={() => setTheme(theme === 'dark' ? 'light' : 'dark')}
            className="w-full flex items-center gap-4 px-3 py-3 rounded-xl text-secondary hover:bg-secondary hover:text-primary transition-all"
          >
            {mounted && theme === 'dark' ? (
              <Sun className="w-6 h-6 flex-shrink-0" />
            ) : (
              <Moon className="w-6 h-6 flex-shrink-0" />
            )}
            <span className="hidden lg:inline text-sm">
              {mounted && theme === 'dark' ? 'Light Mode' : 'Dark Mode'}
            </span>
          </button>
          <button
            onClick={logout}
            className="w-full flex items-center gap-4 px-3 py-3 rounded-xl text-secondary hover:bg-red-500/10 hover:text-red-500 transition-all"
          >
            <LogOut className="w-6 h-6 flex-shrink-0" />
            <span className="hidden lg:inline text-sm">Logout</span>
          </button>
        </div>
      </aside>
    </>
  );
}
