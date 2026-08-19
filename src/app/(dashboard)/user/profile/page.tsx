'use client';

import { useState, useEffect } from 'react';
import { useAuth } from '@/hooks/useAuth';
import { userApi, postApi } from '@/lib/api/endpoints';
import { User, Post } from '@/types';
import { 
  Camera, 
  Calendar, 
  Users, 
  Edit3, 
  Heart,
  MessageCircle,
  Grid,
  Bookmark,
  Settings,
  Loader2,
  UserPlus,
  UserCheck
} from 'lucide-react';
import toast from 'react-hot-toast';
import Link from 'next/link';

export default function ProfilePage() {
  const { user: currentUser, setUser } = useAuth();
  const [profile, setProfile] = useState<User | null>(null);
  const [posts, setPosts] = useState<Post[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [activeTab, setActiveTab] = useState<'posts' | 'bookmarks'>('posts');

  useEffect(() => {
    if (currentUser) {
      loadProfile();
    }
  }, [currentUser]);

  const loadProfile = async () => {
    try {
      const [profileRes, postsRes] = await Promise.all([
        userApi.getProfile(currentUser!.id),
        postApi.getUserPosts(currentUser!.id),
      ]);
      setProfile(profileRes.data);
      setPosts(postsRes.data);
    } catch (error: any) {
      toast.error(error.message || 'Failed to load profile');
    } finally {
      setIsLoading(false);
    }
  };

  if (isLoading || !profile) {
    return (
      <div className="max-w-5xl mx-auto px-4 py-8 flex items-center justify-center min-h-[60vh]">
        <Loader2 className="w-8 h-8 animate-spin text-purple-500" />
      </div>
    );
  }

  return (
    <div className="max-w-5xl mx-auto px-4 pt-4 pb-24 md:pb-4">
      {/* Cover Photo */}
      <div className="relative h-48 md:h-56 bg-gradient-to-r from-purple-500/20 to-purple-700/20 rounded-xl mb-6 overflow-hidden">
        {profile.coverUrl && (
          <img
            src={profile.coverUrl}
            alt="Cover"
            className="w-full h-full object-cover"
          />
        )}
        {currentUser?.id === profile.id && (
          <button className="absolute bottom-4 right-4 p-2 bg-card rounded-lg border border-color hover:bg-secondary transition-colors">
            <Camera className="w-4 h-4" />
          </button>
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
          {currentUser?.id === profile.id && (
            <button className="absolute bottom-0 right-0 p-1.5 bg-card rounded-full border border-color hover:bg-secondary transition-colors">
              <Camera className="w-3 h-3" />
            </button>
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

        {currentUser?.id === profile.id && (
          <div className="flex gap-2">
            <Link href="/user/profile/edit">
              <button className="px-4 py-2 bg-secondary text-primary rounded-lg hover:bg-card transition-colors border border-color flex items-center gap-2">
                <Edit3 className="w-4 h-4" />
                Edit Profile
              </button>
            </Link>
            <Link href="/user/settings">
              <button className="p-2 bg-secondary text-primary rounded-lg hover:bg-card transition-colors border border-color">
                <Settings className="w-4 h-4" />
              </button>
            </Link>
          </div>
        )}
      </div>

      {/* Tabs */}
      <div className="flex border-b border-color mb-6">
        <button
          onClick={() => setActiveTab('posts')}
          className={`px-4 py-2 text-sm font-medium transition-colors relative ${
            activeTab === 'posts'
              ? 'text-primary border-b-2 border-purple-500'
              : 'text-secondary hover:text-primary'
          }`}
        >
          <span className="flex items-center gap-2">
            <Grid className="w-4 h-4" />
            Posts
          </span>
        </button>
        <button
          onClick={() => setActiveTab('bookmarks')}
          className={`px-4 py-2 text-sm font-medium transition-colors relative ${
            activeTab === 'bookmarks'
              ? 'text-primary border-b-2 border-purple-500'
              : 'text-secondary hover:text-primary'
          }`}
        >
          <span className="flex items-center gap-2">
            <Bookmark className="w-4 h-4" />
            Saved
          </span>
        </button>
      </div>

      {/* Posts Grid */}
      {activeTab === 'posts' && (
        <div className="grid grid-cols-3 gap-4">
          {posts.map((post) => (
            <Link key={post.id} href={`/post/${post.id}`} className="aspect-square bg-secondary rounded-xl overflow-hidden relative group">
              {post.mediaUrls.length > 0 ? (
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
                  {post.likeCount}
                </span>
                <span className="flex items-center gap-1">
                  <MessageCircle className="w-4 h-4 fill-white" />
                  {post.commentCount}
                </span>
              </div>
            </Link>
          ))}
          {posts.length === 0 && (
            <div className="col-span-3 text-center py-12 text-secondary">
              <p>No posts yet</p>
              <p className="text-sm mt-1">Share your first post!</p>
            </div>
          )}
        </div>
      )}

      {/* Bookmarks Grid */}
      {activeTab === 'bookmarks' && (
        <div className="text-center py-12 text-secondary">
          <Bookmark className="w-12 h-12 mx-auto mb-4 opacity-30" />
          <p>Your saved posts will appear here</p>
          <p className="text-sm mt-1">Bookmark posts to read them later</p>
        </div>
      )}
    </div>
  );
}
