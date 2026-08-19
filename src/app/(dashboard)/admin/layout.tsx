'use client';

import { useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { useAuth } from '@/hooks/useAuth';
import { 
  Shield, 
  Users, 
  FileText, 
  Flag, 
  Settings, 
  BarChart3,
  LayoutDashboard,
  LogOut
} from 'lucide-react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';

export default function AdminLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const { user, isAuthenticated, isLoading, logout } = useAuth();
  const router = useRouter();
  const pathname = usePathname();

  useEffect(() => {
    if (!isLoading && !isAuthenticated) {
      router.push('/login');
    }
    if (!isLoading && isAuthenticated && user?.role !== 'ADMIN' && user?.role !== 'MODERATOR') {
      router.push('/user/feed');
    }
  }, [isAuthenticated, isLoading, user, router]);

  const navItems = [
    { href: '/admin', icon: LayoutDashboard, label: 'Dashboard' },
    { href: '/admin/analytics', icon: BarChart3, label: 'Analytics' },
    { href: '/admin/users', icon: Users, label: 'Users' },
    { href: '/admin/moderation', icon: FileText, label: 'Moderation' },
    { href: '/admin/reports', icon: Flag, label: 'Reports' },
    { href: '/admin/settings', icon: Settings, label: 'Settings' },
  ];

  if (isLoading) {
    return (
      <div className="min-h-screen bg-primary flex items-center justify-center">
        <div className="flex flex-col items-center gap-4">
          <div className="w-12 h-12 rounded-full border-4 border-purple-500/20 border-t-purple-500 animate-spin" />
          <p className="text-secondary">Loading...</p>
        </div>
      </div>
    );
  }

  if (!isAuthenticated || (user?.role !== 'ADMIN' && user?.role !== 'MODERATOR')) {
    return null;
  }

  return (
    <div className="min-h-screen bg-primary transition-colors duration-300">
      <div className="flex">
        {/* Admin Sidebar */}
        <div className="fixed left-0 top-0 h-full w-[72px] md:w-[244px] bg-card border-r border-color flex flex-col z-40 transition-all duration-300">
          {/* Logo */}
          <div className="flex items-center justify-center md:justify-start h-16 px-4 border-b border-color">
            <div className="flex items-center gap-2">
              <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-purple-500 to-purple-700 flex items-center justify-center text-white font-bold text-lg flex-shrink-0">
                V
              </div>
              <span className="hidden md:block text-xl font-bold gradient-text">Vibe</span>
            </div>
          </div>

          {/* Navigation */}
          <nav className="flex-1 overflow-y-auto py-4 px-2 space-y-1">
            {navItems.map((item) => {
              const isActive = pathname === item.href || pathname?.startsWith(item.href + '/');
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  className={`flex items-center gap-4 px-3 py-3 rounded-xl transition-all ${
                    isActive 
                      ? 'bg-purple-500/10 text-purple-500 font-semibold' 
                      : 'text-secondary hover:bg-secondary hover:text-primary'
                  }`}
                >
                  <item.icon className={`w-6 h-6 flex-shrink-0 ${isActive ? 'text-purple-500' : ''}`} />
                  <span className="hidden md:inline text-sm">{item.label}</span>
                </Link>
              );
            })}
          </nav>

          {/* Logout */}
          <div className="border-t border-color p-2">
            <button
              onClick={logout}
              className="w-full flex items-center gap-4 px-3 py-3 rounded-xl text-secondary hover:bg-red-500/10 hover:text-red-500 transition-all"
            >
              <LogOut className="w-6 h-6 flex-shrink-0" />
              <span className="hidden md:inline text-sm">Logout</span>
            </button>
          </div>
        </div>

        {/* Main Content */}
        <div className="flex-1 min-h-[calc(100vh-5rem)]">
        {/* <div className="flex-1 md:ml-[72px] lg:ml-[244px] min-h-[calc(100vh-5rem)]"> */}
          {children}
        </div>
      </div>
    </div>
  );
}
