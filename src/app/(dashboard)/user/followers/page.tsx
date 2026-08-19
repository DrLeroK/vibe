'use client';

import { useState, useEffect } from 'react';
import { useParams } from 'next/navigation';
import { followApi } from '@/lib/api/endpoints';
import { User } from '@/types';
import { Users, UserPlus, UserCheck, ArrowLeft } from 'lucide-react';
import toast from 'react-hot-toast';
import Link from 'next/link';

interface Follower {
  follower: User;
  status: string;
}

export default function FollowersPage() {
  const params = useParams();
  const userId = params.userId as string;
  const [followers, setFollowers] = useState<Follower[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    if (userId) {
      loadFollowers();
    }
  }, [userId]);

  const loadFollowers = async () => {
    try {
      const response = await followApi.getFollowers(userId);
      setFollowers(response.data);
    } catch (error: any) {
      toast.error(error.message || 'Failed to load followers');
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
          <h1 className="text-2xl font-bold text-primary">Followers</h1>
          <p className="text-sm text-secondary">{followers.length} people follow you</p>
        </div>
      </div>

      {followers.length === 0 ? (
        <div className="text-center py-12">
          <Users className="w-12 h-12 mx-auto mb-4 text-secondary opacity-30" />
          <h3 className="text-lg font-semibold text-primary">No followers yet</h3>
          <p className="text-secondary mt-2">Start connecting with people!</p>
        </div>
      ) : (
        <div className="space-y-2">
          {followers.map((follower) => (
            <div
              key={follower.follower.id}
              className="flex items-center justify-between p-4 bg-card rounded-2xl border border-color hover:border-purple-500/30 transition-all"
            >
              <Link href={`/user/profile/${follower.follower.username}`} className="flex items-center gap-3 flex-1">
                {follower.follower.avatarUrl ? (
                  <img
                    src={follower.follower.avatarUrl}
                    alt={follower.follower.fullName}
                    className="w-10 h-10 rounded-full object-cover"
                  />
                ) : (
                  <div className="w-10 h-10 rounded-full bg-gradient-to-br from-purple-500 to-purple-700 flex items-center justify-center text-white font-semibold text-sm">
                    {follower.follower.fullName?.charAt(0) || 'U'}
                  </div>
                )}
                <div>
                  <p className="font-semibold text-primary">{follower.follower.fullName}</p>
                  <p className="text-sm text-secondary">@{follower.follower.username}</p>
                </div>
              </Link>
              {follower.status === 'PENDING' ? (
                <span className="px-2 py-1 text-xs bg-yellow-500/20 text-yellow-600 rounded-full">
                  Pending
                </span>
              ) : (
                <button className="p-2 rounded-lg bg-secondary hover:bg-card transition-colors border border-color">
                  <UserCheck className="w-4 h-4 text-green-500" />
                </button>
              )}
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
