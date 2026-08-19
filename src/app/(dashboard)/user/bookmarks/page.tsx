'use client';

import { useState, useEffect } from 'react';
import { bookmarkApi } from '@/lib/api/endpoints';
import { Post } from '@/types';
import { Bookmark, Heart, MessageCircle, Share2, Trash2, Loader2 } from 'lucide-react';
import toast from 'react-hot-toast';
import Link from 'next/link';

export default function BookmarksPage() {
  const [bookmarks, setBookmarks] = useState<Post[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    loadBookmarks();
  }, []);

  const loadBookmarks = async () => {
    try {
      const response = await bookmarkApi.getBookmarks();
      let data = response.data;
      if (data && Array.isArray(data)) {
        setBookmarks(data);
      } else if (data && data.bookmarks && Array.isArray(data.bookmarks)) {
        setBookmarks(data.bookmarks);
      } else {
        setBookmarks([]);
      }
    } catch (error: any) {
      console.error('Bookmarks error:', error);
      toast.error(error.message || 'Failed to load bookmarks');
      setBookmarks([]);
    } finally {
      setIsLoading(false);
    }
  };

  const removeBookmark = async (postId: string) => {
    try {
      await bookmarkApi.toggle(postId);
      setBookmarks(prev => prev.filter(p => p.id !== postId));
      toast.success('Removed from bookmarks');
    } catch (error: any) {
      toast.error(error.message || 'Failed to remove bookmark');
    }
  };

  if (isLoading) {
    return (
      <div className="max-w-3xl mx-auto px-4 pt-4 pb-24 md:pb-4 flex items-center justify-center min-h-[60vh]">
        <Loader2 className="w-8 h-8 animate-spin text-purple-500" />
      </div>
    );
  }

  return (
    <div className="max-w-3xl mx-auto px-4 pt-4 pb-24 md:pb-4">
      <div className="flex items-center gap-3 mb-6">
        <Bookmark className="w-6 h-6 text-purple-500" />
        <h1 className="text-2xl font-bold text-primary">Saved Posts</h1>
      </div>

      {bookmarks.length === 0 ? (
        <div className="text-center py-12">
          <Bookmark className="w-12 h-12 mx-auto mb-4 text-secondary opacity-30" />
          <h3 className="text-lg font-semibold text-primary">No saved posts</h3>
          <p className="text-secondary mt-2">Save posts to read them later</p>
          <Link href="/user/feed">
            <button className="mt-4 px-6 py-2 bg-gradient-to-r from-purple-500 to-purple-700 text-white font-medium rounded-lg hover:shadow-lg hover:shadow-purple-500/25 transition-all">
              Explore Feed
            </button>
          </Link>
        </div>
      ) : (
        <div className="space-y-4">
          {bookmarks.map((post) => (
            <div key={post.id} className="bg-card rounded-2xl border border-color p-4 hover:border-purple-500/30 transition-all">
              <div className="flex items-center justify-between mb-3">
                <Link href={`/user/profile/${post.author?.username}`} className="flex items-center gap-3">
                  <div className="w-8 h-8 rounded-full bg-gradient-to-br from-purple-500 to-purple-700 flex items-center justify-center text-white text-xs font-semibold">
                    {post.author?.fullName?.charAt(0) || 'U'}
                  </div>
                  <div>
                    <p className="font-semibold text-primary text-sm">{post.author?.fullName || 'Unknown'}</p>
                    <p className="text-xs text-secondary">@{post.author?.username || 'unknown'}</p>
                  </div>
                </Link>
                <button
                  onClick={() => removeBookmark(post.id)}
                  className="p-1.5 rounded-lg hover:bg-red-500/10 text-secondary hover:text-red-500 transition-colors"
                >
                  <Trash2 className="w-4 h-4" />
                </button>
              </div>

              <p className="text-primary text-sm mb-3">{post.content}</p>

              {post.mediaUrls && post.mediaUrls.length > 0 && (
                <div className="mb-3 rounded-xl overflow-hidden">
                  <img
                    src={post.mediaUrls[0]}
                    alt="Post media"
                    className="w-full h-auto max-h-48 object-cover"
                  />
                </div>
              )}

              <div className="flex items-center gap-4 text-xs text-secondary">
                <span className="flex items-center gap-1">
                  <Heart className="w-3 h-3" />
                  {post.likeCount || 0}
                </span>
                <span className="flex items-center gap-1">
                  <MessageCircle className="w-3 h-3" />
                  {post.commentCount || 0}
                </span>
                <span className="flex items-center gap-1">
                  <Share2 className="w-3 h-3" />
                  {post.shareCount || 0}
                </span>
                <span className="ml-auto">
                  {post.createdAt ? new Date(post.createdAt).toLocaleDateString() : ''}
                </span>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
