'use client';

import { useState, useEffect, useCallback } from 'react';
import { useParams } from 'next/navigation';
import { useAuth } from '@/hooks/useAuth';
import { userApi, postApi, followApi } from '@/lib/api/endpoints';
import { User, Post } from '@/types';
import { 
  Camera, 
  Calendar, 
  Users, 
  UserPlus,
  UserCheck,
  Heart,
  MessageCircle,
  Grid,
  Loader2,
  ArrowLeft,
  Flag
} from 'lucide-react';
import toast from 'react-hot-toast';
import Link from 'next/link';
import { ReportModal } from '@/components/ui/ReportModal';

export default function UserProfilePage() {
  const params = useParams();
  const username = params.username as string;
  const { user: currentUser } = useAuth();
  const [profile, setProfile] = useState<User | null>(null);
  const [posts, setPosts] = useState<Post[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [isFollowing, setIsFollowing] = useState(false);
  const [isPending, setIsPending] = useState(false);
  const [showReportModal, setShowReportModal] = useState(false);

  const loadProfile = useCallback(async () => {
    if (!username) return;
    
    try {
      console.log('Loading profile for:', username);
      
      const [profileRes, postsRes] = await Promise.all([
        userApi.getProfile(username),
        postApi.getUserPosts(username),
      ]);
      
      const profileData = profileRes.data;
      console.log('Profile data:', profileData);
      
      setProfile(profileData);
      setPosts(postsRes.data || []);
      
      // Check if this is the current user's profile
      if (currentUser && profileData.id === currentUser.id) {
        setIsFollowing(false);
        setIsPending(false);
        console.log('This is the current user\'s profile');
      } else {
        // Check follow status from the profile response
        const status = (profileData as any).followStatus;
        console.log('Follow status for', username, ':', status);
        
        if (status === 'ACCEPTED') {
          setIsFollowing(true);
          setIsPending(false);
          console.log('User is being followed');
        } else if (status === 'PENDING') {
          setIsFollowing(false);
          setIsPending(true);
          console.log('Follow request is pending');
        } else {
          setIsFollowing(false);
          setIsPending(false);
          console.log('User is not being followed');
        }
      }
    } catch (error: any) {
      console.error('Error loading profile:', error);
      toast.error(error.message || 'Failed to load profile');
    } finally {
      setIsLoading(false);
    }
  }, [username, currentUser]);

  useEffect(() => {
    if (username) {
      loadProfile();
    }
  }, [username, loadProfile]);

  const handleFollowToggle = async () => {
    if (!profile) return;
    
    try {
      console.log('Current state - isFollowing:', isFollowing, 'isPending:', isPending);
      
      if (isFollowing || isPending) {
        // Unfollow
        console.log('Unfollowing user:', profile.id);
        await followApi.unfollow(profile.id);
        setIsFollowing(false);
        setIsPending(false);
        toast.success('Unfollowed user');
        await loadProfile();
        return;
      }
      
      // Follow
      console.log('Following user:', profile.id);
      try {
        const result = await followApi.follow(profile.id);
        const status = result.data.status;
        console.log('Follow result status:', status);
        
        if (status === 'ACCEPTED') {
          setIsFollowing(true);
          setIsPending(false);
          toast.success('Now following!');
        } else if (status === 'PENDING') {
          setIsFollowing(false);
          setIsPending(true);
          toast.success('Follow request sent!');
        }
      } catch (followError: any) {
        // Handle "already following" error
        if (followError.message && followError.message.includes('already exists')) {
          console.log('Already following, updating status');
          setIsFollowing(true);
          setIsPending(false);
          toast.success('You are already following this user');
        } else {
          throw followError;
        }
      }
      
      // Reload profile to get updated status and counts
      await loadProfile();
    } catch (error: any) {
      console.error('Error updating follow status:', error);
      toast.error(error.message || 'Failed to update follow status');
    }
  };

  if (isLoading || !profile) {
    return (
      <div className="max-w-5xl mx-auto px-4 py-8 flex items-center justify-center min-h-[60vh]">
        <Loader2 className="w-8 h-8 animate-spin text-purple-500" />
      </div>
    );
  }

  const isOwnProfile = currentUser?.id === profile.id;

  const getFollowButton = () => {
    if (isOwnProfile) return null;
    
    console.log('Rendering button - isFollowing:', isFollowing, 'isPending:', isPending);
    
    if (isFollowing) {
      return {
        text: 'Following',
        icon: <UserCheck className="w-4 h-4" />,
        className: 'bg-secondary text-primary border border-color hover:bg-red-500/10 hover:text-red-500 hover:border-red-500/20'
      };
    }
    if (isPending) {
      return {
        text: 'Pending',
        icon: <UserCheck className="w-4 h-4" />,
        className: 'bg-yellow-500/20 text-yellow-600 border border-yellow-500/20 cursor-default'
      };
    }
    return {
      text: 'Follow',
      icon: <UserPlus className="w-4 h-4" />,
      className: 'bg-gradient-to-r from-purple-500 to-purple-700 text-white hover:shadow-lg hover:shadow-purple-500/25'
    };
  };

  const followButton = getFollowButton();

  return (
    <div className="max-w-5xl mx-auto px-4 pt-4 pb-24 md:pb-4">
      {/* Back Button */}
      <Link href="/user/feed" className="inline-flex items-center gap-2 text-secondary hover:text-primary transition-colors mb-4">
        <ArrowLeft className="w-5 h-5" />
        <span>Back</span>
      </Link>

      {/* Cover Photo */}
      <div className="relative h-48 md:h-56 bg-gradient-to-r from-purple-500/20 to-purple-700/20 rounded-xl mb-6 overflow-hidden">
        {profile.coverUrl && (
          <img
            src={profile.coverUrl}
            alt="Cover"
            className="w-full h-full object-cover"
          />
        )}
      </div>

      {/* Profile Info */}
      <div className="flex flex-col md:flex-row items-start md:items-end gap-6 mb-8 -mt-12 relative z-10">
        <div className="relative ml-4 md:ml-0">
          <div className="w-24 h-24 rounded-full border-4 border-card bg-gradient-to-br from-purple-500 to-purple-700 flex items-center justify-center text-white text-2xl font-bold">
            {profile.fullName?.charAt(0) || 'U'}
          </div>
          {profile.avatarUrl && (
            <img
              src={profile.avatarUrl}
              alt={profile.fullName}
              className="w-24 h-24 rounded-full border-4 border-card object-cover"
            />
          )}
        </div>

        <div className="flex-1">
          <div className="flex items-center gap-4 flex-wrap">
            <h1 className="text-2xl font-bold text-primary">{profile.fullName}</h1>
            <span className="text-secondary">@{profile.username}</span>
            {profile.isPrivate && (
              <span className="px-2 py-0.5 text-xs bg-yellow-500/20 text-yellow-600 rounded-full">
                Private
              </span>
            )}
          </div>
          {profile.bio && (
            <p className="text-secondary mt-2 max-w-lg">{profile.bio}</p>
          )}
          <div className="flex items-center gap-6 mt-3 text-sm text-secondary flex-wrap">
            <Link href={`/user/followers/${profile.id}`} className="flex items-center gap-1 hover:text-primary transition-colors">
              <Users className="w-4 h-4" />
              {profile._count?.followers || 0} followers
            </Link>
            <Link href={`/user/following/${profile.id}`} className="flex items-center gap-1 hover:text-primary transition-colors">
              <Users className="w-4 h-4" />
              {profile._count?.following || 0} following
            </Link>
            <span className="flex items-center gap-1">
              <Calendar className="w-4 h-4" />
              Joined {new Date(profile.createdAt).toLocaleDateString()}
            </span>
          </div>
        </div>

        <div className="flex gap-2">
          {followButton && (
            <button
              onClick={handleFollowToggle}
              className={`px-4 py-2 rounded-lg transition-all flex items-center gap-2 ${followButton.className}`}
            >
              {followButton.icon}
              {followButton.text}
            </button>
          )}
          
          {!isOwnProfile && (
            <button
              onClick={() => setShowReportModal(true)}
              className="p-2 text-secondary hover:text-red-500 hover:bg-red-500/10 rounded-lg transition-colors border border-color"
              title="Report user"
            >
              <Flag className="w-4 h-4" />
            </button>
          )}
        </div>
      </div>

      {/* Posts Grid */}
      <div className="grid grid-cols-3 gap-4">
        {posts.map((post) => (
          <div key={post.id} className="aspect-square bg-secondary rounded-xl overflow-hidden relative group">
            {post.mediaUrls && post.mediaUrls.length > 0 ? (
              <img
                src={post.mediaUrls[0]}
                alt="Post"
                className="w-full h-full object-cover"
              />
            ) : (
              <div className="w-full h-full flex items-center justify-center text-4xl text-secondary">
                📝
              </div>
            )}
            <div className="absolute inset-0 bg-black/50 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center gap-6 text-white">
              <span className="flex items-center gap-1">
                <Heart className="w-4 h-4 fill-white" />
                {post.likeCount || 0}
              </span>
              <span className="flex items-center gap-1">
                <MessageCircle className="w-4 h-4 fill-white" />
                {post.commentCount || 0}
              </span>
            </div>
          </div>
        ))}
        {posts.length === 0 && (
          <div className="col-span-3 text-center py-12 text-secondary">
            <p>No posts yet</p>
          </div>
        )}
      </div>

      {/* Report Modal */}
      <ReportModal
        isOpen={showReportModal}
        onClose={() => setShowReportModal(false)}
        targetId={profile.id}
        targetType="user"
        targetName={`${profile.fullName} (@${profile.username})`}
      />
    </div>
  );
}
