'use client';

import { useState, useEffect } from 'react';
import { useAuth } from '@/hooks/useAuth';
import { postApi } from '@/lib/api/endpoints';
import { Post } from '@/components/feed/Post';
import { Stories } from '@/components/feed/Stories';
import { Loader2 } from 'lucide-react';
import toast from 'react-hot-toast';

export default function FeedPage() {
  const { user } = useAuth();
  const [posts, setPosts] = useState<any[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [page, setPage] = useState(1);
  const [hasMore, setHasMore] = useState(true);

  const loadFeed = async (pageNum: number) => {
    try {
      const response = await postApi.getFeed(pageNum, 10);
      if (pageNum === 1) {
        setPosts(response.data || []);
      } else {
        setPosts(prev => [...prev, ...(response.data || [])]);
      }
      setHasMore((response.data || []).length === 10);
    } catch (error: any) {
      toast.error(error.message || 'Failed to load feed');
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    loadFeed(1);
  }, []);

  const refreshFeed = () => {
    setPage(1);
    loadFeed(1);
  };

  if (isLoading && posts.length === 0) {
    return (
      <div className="flex items-center justify-center min-h-[60vh]">
        <Loader2 className="w-8 h-8 animate-spin text-purple-500" />
      </div>
    );
  }

  return (
    <div className="max-w-[470px] mx-auto px-4 pt-4 pb-24 md:pb-4">
      {/* Stories */}
      <Stories />

      {/* Feed */}
      <div className="space-y-4">
        {posts.length === 0 ? (
          <div className="text-center py-12 text-secondary">
            <p className="text-lg font-medium text-primary">No posts to show</p>
            <p className="text-sm mt-1">Follow people to see their posts</p>
          </div>
        ) : (
          posts.map((post) => (
            <Post key={post.id} post={post} onUpdate={refreshFeed} />
          ))
        )}

        {hasMore && posts.length > 0 && (
          <button
            onClick={() => {
              const nextPage = page + 1;
              setPage(nextPage);
              loadFeed(nextPage);
            }}
            className="w-full py-2 text-sm text-secondary hover:text-primary transition-colors"
          >
            Load more
          </button>
        )}
      </div>
    </div>
  );
}
