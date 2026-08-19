'use client';

import { useState, useEffect } from 'react';
import { useParams } from 'next/navigation';
import { followApi, userApi } from '@/lib/api/endpoints';
import { User } from '@/types';
import { Users, UserPlus, UserCheck, ArrowLeft, Loader2 } from 'lucide-react';
import toast from 'react-hot-toast';
import Link from 'next/link';

export default function FollowersPage() {
  const params = useParams();
  const userId = params.userId as string;
  const [followers, setFollowers] = useState<any[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [profile, setProfile] = useState<User | null>(null);

  useEffect(() => {
    if (userId) {
      loadData();
    }
  }, [userId]);

  const loadData = async () => {
    try {
      const [profileRes, followersRes] = await Promise.all([
        userApi.getProfile(userId),
        followApi.getFollowers(userId)
      ]);
      setProfile(profileRes.data);
      setFollowers(followersRes.data);
    } catch (error: any) {
      toast.error(error.message || 'Failed to load data');
    } finally {
      setIsLoading(false);
    }
  };

  const handleFollow = async (targetUserId: string) => {
    try {
      await followApi.follow(targetUserId);
      toast.success('Follow request sent!');
      loadData();
    } catch (error: any) {
      toast.error(error.message || 'Failed to follow user');
    }
  };

  const handleUnfollow = async (targetUserId: string) => {
    try {
      await followApi.unfollow(targetUserId);
      toast.success('Unfollowed user');
      loadData();
    } catch (error: any) {
      toast.error(error.message || 'Failed to unfollow user');
    }
  };

  if (isLoading) {
    return (
      <div className="max-w-3xl mx-auto px-4 py-8 flex items-center justify-center min-h-[60vh]">
        <Loader2 className="w-8 h-8 animate-spin text-purple-500" />
      </div>
    );
  }

  return (
    <div className="max-w-3xl mx-auto px-4 py-8">
      <div className="flex items-center gap-4 mb-6">
        <Link href={`/user/profile/${userId}`} className="p-2 rounded-lg hover:bg-secondary transition-colors">
          <ArrowLeft className="w-5 h-5" />
        </Link>
        <div>
          <h1 className="text-2xl font-bold text-primary">Followers</h1>
          <p className="text-sm text-secondary">
            {followers.length} {followers.length === 1 ? 'person follows' : 'people follow'} {profile?.fullName || 'this user'}
          </p>
        </div>
      </div>

      {followers.length === 0 ? (
        <div className="text-center py-12">
          <Users className="w-12 h-12 mx-auto mb-4 text-secondary opacity-30" />
          <h3 className="text-lg font-semibold text-primary">No followers yet</h3>
          <p className="text-secondary mt-2">When people follow {profile?.fullName || 'this user'}, they'll appear here</p>
        </div>
      ) : (
        <div className="space-y-2">
          {followers.map((follow) => (
            <div
              key={follow.follower.id}
              className="flex items-center justify-between p-4 bg-card rounded-2xl border border-color hover:border-purple-500/30 transition-all"
            >
              <Link href={`/user/profile/${follow.follower.username}`} className="flex items-center gap-3 flex-1">
                {follow.follower.avatarUrl ? (
                  <img
                    src={follow.follower.avatarUrl}
                    alt={follow.follower.fullName}
                    className="w-10 h-10 rounded-full object-cover"
                  />
                ) : (
                  <div className="w-10 h-10 rounded-full bg-gradient-to-br from-purple-500 to-purple-700 flex items-center justify-center text-white font-semibold text-sm">
                    {follow.follower.fullName?.charAt(0) || 'U'}
                  </div>
                )}
                <div>
                  <p className="font-semibold text-primary">{follow.follower.fullName}</p>
                  <p className="text-sm text-secondary">@{follow.follower.username}</p>
                </div>
              </Link>
              {follow.status === 'PENDING' ? (
                <span className="px-2 py-1 text-xs bg-yellow-500/20 text-yellow-600 rounded-full">
                  Pending
                </span>
              ) : (
                <button
                  onClick={() => handleUnfollow(follow.follower.id)}
                  className="px-4 py-1.5 bg-secondary text-secondary hover:text-red-500 hover:bg-red-500/10 transition-colors rounded-lg border border-color"
                >
                  Unfollow
                </button>
              )}
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
