'use client';

import { useState, useEffect } from 'react';
import { adminApi } from '@/lib/api/endpoints';
import { 
  Users, 
  FileText, 
  MessageCircle, 
  Heart, 
  Clock, 
  UserX,
  Loader2
} from 'lucide-react';
import toast from 'react-hot-toast';

interface Stats {
  totalUsers: number;
  totalPosts: number;
  totalComments: number;
  totalLikes: number;
  totalConversations: number;
  activeStories: number;
  bannedUsersCount: number;
}

export default function AdminAnalyticsPage() {
  const [stats, setStats] = useState<Stats | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    loadStats();
  }, []);

  const loadStats = async () => {
    try {
      const response = await adminApi.getStats();
      setStats(response.data);
    } catch (error: any) {
      toast.error(error.message || 'Failed to load stats');
    } finally {
      setIsLoading(false);
    }
  };

  const statCards = [
    { label: 'Total Users', value: stats?.totalUsers || 0, icon: Users, color: 'from-blue-500 to-blue-600' },
    { label: 'Total Posts', value: stats?.totalPosts || 0, icon: FileText, color: 'from-green-500 to-emerald-600' },
    { label: 'Total Comments', value: stats?.totalComments || 0, icon: MessageCircle, color: 'from-purple-500 to-indigo-600' },
    { label: 'Total Likes', value: stats?.totalLikes || 0, icon: Heart, color: 'from-red-500 to-pink-600' },
    { label: 'Conversations', value: stats?.totalConversations || 0, icon: MessageCircle, color: 'from-yellow-500 to-orange-600' },
    { label: 'Active Stories', value: stats?.activeStories || 0, icon: Clock, color: 'from-cyan-500 to-blue-600' },
    { label: 'Banned Users', value: stats?.bannedUsersCount || 0, icon: UserX, color: 'from-red-500 to-rose-600' },
  ];

  if (isLoading) {
    return (
      <div className="flex items-center justify-center min-h-[60vh]">
        <Loader2 className="w-8 h-8 animate-spin text-purple-500" />
      </div>
    );
  }

  return (
    <div className="max-w-7xl mx-auto px-4 py-8">
      <div className="mb-8">
        <h1 className="text-2xl font-bold text-primary">Analytics Dashboard</h1>
        <p className="text-secondary">Platform overview and key metrics</p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        {statCards.map((stat, index) => (
          <div key={index} className="bg-card rounded-2xl border border-color p-6 hover:shadow-lg transition-all hover:border-purple-500/30">
            <div className="flex items-center justify-between mb-4">
              <div className={`w-12 h-12 rounded-xl bg-gradient-to-r ${stat.color} flex items-center justify-center text-white`}>
                <stat.icon className="w-6 h-6" />
              </div>
              <span className="text-2xl font-bold text-primary">{stat.value.toLocaleString()}</span>
            </div>
            <p className="text-sm text-secondary">{stat.label}</p>
          </div>
        ))}
      </div>
    </div>
  );
}
