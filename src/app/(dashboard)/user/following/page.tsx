'use client';

import { useState, useEffect } from 'react';
import { useParams } from 'next/navigation';
import { followApi } from '@/lib/api/endpoints';
import { User } from '@/types';
import { Users, UserPlus, UserCheck, ArrowLeft } from 'lucide-react';
import toast from 'react-hot-toast';
import Link from 'next/link';

interface Following {
  following: User;
  status: string;
}

export default function FollowingPage() {
  const params = useParams();
  const userId = params.userId as string;
  const [following, setFollowing] = useState<Following[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    if (userId) {
      loadFollowing();
    }
  }, [userId]);

  const loadFollowing = async () => {
    try {
      const response = await followApi.getFollowing(userId);
      setFollowing(response.data);
    } catch (error: any) {
      toast.error(error.message || 'Failed to load following');
    } finally {
      setIsLoading(false);
    }
  };

  if (isLoading) {
    return (
      <div className="max-w-3xl mx-auto px-4 py-8">
        <div className="space-y-4">
          {[1, 2, 3, 4].map((i) => (
            <div key={i} className="bg-card rounded-2xl border border-color p-4 animate-pulse">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-full bg-secondary" />
                <div className="flex-1">
                  <div className="h-4 bg-secondary rounded w-24 mb-2" />
                  <div className="h-3 bg-secondary rounded w-16" />
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-3xl mx-auto px-4 py-8">
      <div className="flex items-center gap-4 mb-6">
        <Link href="/user/profile" className="p-2 rounded-lg hover:bg-secondary transition-colors">
          <ArrowLeft className="w-5 h-5" />
        </Link>
        <div>
          <h1 className="text-2xl font-bold text-primary">Following</h1>
          <p className="text-sm text-secondary">Following {following.length} people</p>
        </div>
      </div>

      {following.length === 0 ? (
        <div className="text-center py-12">
          <Users className="w-12 h-12 mx-auto mb-4 text-secondary opacity-30" />
          <h3 className="text-lg font-semibold text-primary">Not following anyone yet</h3>
          <p className="text-secondary mt-2">Explore and connect with people!</p>
          <Link href="/user/explore">
            <button className="mt-4 px-6 py-2 bg-gradient-to-r from-purple-500 to-purple-700 text-white font-medium rounded-lg hover:shadow-lg hover:shadow-purple-500/25 transition-all">
              Explore
            </button>
          </Link>
        </div>
      ) : (
        <div className="space-y-2">
          {following.map((follow) => (
            <div
              key={follow.following.id}
              className="flex items-center justify-between p-4 bg-card rounded-2xl border border-color hover:border-purple-500/30 transition-all"
            >
              <Link href={`/user/profile/${follow.following.username}`} className="flex items-center gap-3 flex-1">
                {follow.following.avatarUrl ? (
                  <img
                    src={follow.following.avatarUrl}
                    alt={follow.following.fullName}
                    className="w-10 h-10 rounded-full object-cover"
                  />
                ) : (
                  <div className="w-10 h-10 rounded-full bg-gradient-to-br from-purple-500 to-purple-700 flex items-center justify-center text-white font-semibold text-sm">
                    {follow.following.fullName?.charAt(0) || 'U'}
                  </div>
                )}
                <div>
                  <p className="font-semibold text-primary">{follow.following.fullName}</p>
                  <p className="text-sm text-secondary">@{follow.following.username}</p>
                </div>
              </Link>
              <button className="p-2 rounded-lg bg-secondary hover:bg-red-500/10 transition-colors border border-color hover:border-red-500/20 group">
                <UserCheck className="w-4 h-4 text-secondary group-hover:text-red-500 transition-colors" />
              </button>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
