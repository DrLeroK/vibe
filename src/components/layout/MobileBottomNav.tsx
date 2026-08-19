'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Home, Compass, MessageCircle, PlusSquare, User } from 'lucide-react';

export function MobileBottomNav() {
  const pathname = usePathname();

  // Only show main navigation items (not in hamburger menu)
  const navItems = [
    { href: '/user/feed', icon: Home, label: 'Home' },
    { href: '/user/explore', icon: Compass, label: 'Explore' },
    { href: '/user/chat', icon: MessageCircle, label: 'Messages' },
    { href: '/user/profile', icon: User, label: 'Profile' },
  ];

  const isActive = (href: string) => pathname === href || pathname?.startsWith(href + '/');

  return (
    <div className="md:hidden fixed bottom-0 left-0 right-0 bg-card border-t border-color z-50 safe-bottom">
      <div className="flex items-center justify-around h-16 px-2">
        {navItems.map((item) => (
          <Link
            key={item.href}
            href={item.href}
            className={`flex flex-col items-center gap-0.5 px-3 py-1 rounded-lg transition-all ${
              isActive(item.href) ? 'text-purple-500' : 'text-secondary hover:text-primary'
            }`}
          >
            <item.icon className={`w-6 h-6 ${isActive(item.href) ? 'fill-purple-500/20' : ''}`} />
            <span className="text-[10px]">{item.label}</span>
          </Link>
        ))}
      </div>
    </div>
  );
}
