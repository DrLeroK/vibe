'use client';

import { useState, useEffect, useCallback } from 'react';
import { useRouter } from 'next/navigation';
import { userApi, postApi } from '@/lib/api/endpoints';
import { User, Post } from '@/types';
import { Search, Users, Loader2 } from 'lucide-react';
import toast from 'react-hot-toast';
import Link from 'next/link';
import { useAuth } from '@/hooks/useAuth';

export default function ExplorePage() {
  const router = useRouter();
  const { user: currentUser } = useAuth();
  const [searchQuery, setSearchQuery] = useState('');
  const [searchResults, setSearchResults] = useState<User[]>([]);
  const [isSearching, setIsSearching] = useState(false);
  const [trendingPosts, setTrendingPosts] = useState<Post[]>([]);

  useEffect(() => {
    loadTrending();
  }, []);

  const loadTrending = async () => {
    try {
      const response = await postApi.getFeed(1, 5);
      setTrendingPosts(response.data || []);
    } catch (error: any) {
      console.error('Failed to load trending:', error);
    }
  };

  const handleSearch = useCallback(async (query: string) => {
    setSearchQuery(query);
    if (!query.trim() || query.length < 2) {
      setSearchResults([]);
      return;
    }

    setIsSearching(true);
    try {
      const response = await userApi.searchUsers(query);
      console.log('Search response:', response);
      
      // Extract users from the response
      let users: User[] = [];
      if (response.data && Array.isArray(response.data)) {
        users = response.data;
      } else if (response.data && response.data.users && Array.isArray(response.data.users)) {
        users = response.data.users;
      } else if (Array.isArray(response)) {
        users = response;
      }
      
      console.log('Extracted users:', users);
      
      // Filter out current user
      const filteredUsers = users.filter((u: User) => u.id !== currentUser?.id);
      console.log('Filtered users:', filteredUsers);
      
      setSearchResults(filteredUsers);
    } catch (error: any) {
      console.error('Search error:', error);
      toast.error(error.message || 'Failed to search users');
    } finally {
      setIsSearching(false);
    }
  }, [currentUser]);

  // Debounced search
  useEffect(() => {
    const timer = setTimeout(() => {
      if (searchQuery.length >= 2) {
        handleSearch(searchQuery);
      } else if (searchQuery.length === 0) {
        setSearchResults([]);
      }
    }, 500);
    return () => clearTimeout(timer);
  }, [searchQuery, handleSearch]);

  return (
    <div className="max-w-2xl mx-auto px-4 pt-4 pb-24 md:pb-4">
      <h1 className="text-2xl font-bold text-primary mb-6">Explore</h1>

      {/* Search Bar */}
      <div className="relative mb-8">
        <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-secondary" />
        <input
          type="text"
          placeholder="Search for users..."
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          className="w-full pl-12 pr-4 py-3 bg-secondary text-primary border border-color rounded-xl focus:ring-2 focus:ring-purple-500 focus:border-transparent transition-all"
        />
        {isSearching && (
          <div className="absolute right-4 top-1/2 -translate-y-1/2">
            <Loader2 className="w-5 h-5 animate-spin text-purple-500" />
          </div>
        )}
      </div>

      {/* Search Results */}
      {searchQuery && (
        <div className="mb-8">
          <h2 className="text-lg font-semibold text-primary mb-4 flex items-center gap-2">
            <Users className="w-5 h-5" />
            Search Results
            {searchResults.length > 0 && (
              <span className="text-sm text-secondary font-normal">({searchResults.length})</span>
            )}
          </h2>

          {isSearching ? (
            <div className="flex justify-center py-8">
              <Loader2 className="w-6 h-6 animate-spin text-purple-500" />
            </div>
          ) : searchResults.length === 0 && searchQuery.length >= 2 ? (
            <div className="text-center py-8 text-secondary">
              <p>No users found</p>
              <p className="text-sm mt-1">Try a different search term</p>
            </div>
          ) : searchQuery.length < 2 ? (
            <div className="text-center py-8 text-secondary">
              <p className="text-sm">Type at least 2 characters to search</p>
            </div>
          ) : (
            <div className="space-y-2">
              {searchResults.map((user) => {
                const isOwnProfile = currentUser?.id === user.id;
                
                return (
                  <Link
                    key={user.id}
                    href={isOwnProfile ? `/user/profile` : `/user/profile/${user.username}`}
                    className="flex items-center gap-3 p-3 bg-card rounded-xl border border-color hover:border-purple-500/30 transition-all hover:shadow-md"
                  >
                    <div className="w-10 h-10 rounded-full bg-gradient-to-br from-purple-500 to-purple-700 flex items-center justify-center text-white font-semibold text-sm">
                      {user.fullName?.charAt(0) || 'U'}
                    </div>
                    <div>
                      <p className="font-semibold text-primary">{user.fullName}</p>
                      <p className="text-sm text-secondary">@{user.username}</p>
                      {isOwnProfile && (
                        <span className="text-xs text-purple-500">(You)</span>
                      )}
                    </div>
                  </Link>
                );
              })}
            </div>
          )}
        </div>
      )}

      {/* Trending Posts */}
      {!searchQuery && (
        <div>
          <h2 className="text-lg font-semibold text-primary mb-4">Trending Posts</h2>
          <div className="space-y-4">
            {trendingPosts.length === 0 ? (
              <div className="text-center py-8 text-secondary">
                <p>No trending posts</p>
              </div>
            ) : (
              trendingPosts.slice(0, 3).map((post) => (
                <div key={post.id} className="bg-card rounded-xl border border-color p-4 hover:border-purple-500/30 transition-all">
                  <Link href={`/user/profile/${post.author.username}`} className="flex items-center gap-3 mb-3">
                    <div className="w-8 h-8 rounded-full bg-gradient-to-br from-purple-500 to-purple-700 flex items-center justify-center text-white text-xs font-semibold">
                      {post.author.fullName?.charAt(0) || 'U'}
                    </div>
                    <div>
                      <p className="font-semibold text-primary text-sm">{post.author.fullName}</p>
                      <p className="text-xs text-secondary">@{post.author.username}</p>
                    </div>
                  </Link>
                  <p className="text-primary text-sm line-clamp-2">{post.content}</p>
                  <div className="flex items-center gap-4 mt-3 text-xs text-secondary">
                    <span>❤️ {post.likeCount}</span>
                    <span>💬 {post.commentCount}</span>
                    <span>🔄 {post.shareCount}</span>
                  </div>
                </div>
              ))
            )}
          </div>
        </div>
      )}
    </div>
  );
}
