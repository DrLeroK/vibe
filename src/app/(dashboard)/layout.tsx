'use client';

import { useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { useAuth } from '@/hooks/useAuth';
import { InstagramSidebar } from '@/components/layout/InstagramSidebar';
import { MobileBottomNav } from '@/components/layout/MobileBottomNav';
import { MobileMenu } from '@/components/layout/MobileMenu';

export default function DashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const { isAuthenticated, isLoading } = useAuth();
  const router = useRouter();

  useEffect(() => {
    if (!isLoading && !isAuthenticated) {
      router.push('/login');
    }
  }, [isAuthenticated, isLoading, router]);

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

  if (!isAuthenticated) {
    return null;
  }

  return (
    <div className="min-h-screen bg-primary transition-colors duration-300">
      {/* Desktop Sidebar - Hidden on mobile */}
      <InstagramSidebar />

      {/* Mobile Hamburger Menu - Only visible on mobile (Top-Right) */}
      <MobileMenu />

      {/* Main Content */}
      <main className="md:ml-[72px] lg:ml-[244px] min-h-screen pb-20 md:pb-0">
        {children}
      </main>

      {/* Mobile Bottom Navigation - Only visible on mobile */}
      <MobileBottomNav />
    </div>
  );
}
