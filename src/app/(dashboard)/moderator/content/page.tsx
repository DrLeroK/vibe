'use client';

import { useState, useEffect } from 'react';
import { postApi } from '@/lib/api/endpoints';
import { Post } from '@/types';
import { 
  FileText, 
  Search, 
  Eye, 
  Trash2,
  Loader2,
  AlertTriangle,
  CheckCircle,
  ChevronLeft,
  ChevronRight
} from 'lucide-react';
import toast from 'react-hot-toast';

export default function ModeratorContentPage() {
  const [posts, setPosts] = useState<Post[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [search, setSearch] = useState('');
  const [page, setPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);

  useEffect(() => {
    loadContent();
  }, [page]);

  const loadContent = async () => {
    setIsLoading(true);
    try {
      const response = await postApi.getFeed(page, 20);
      setPosts(response.data || []);
      // In real app, get total pages from response
      setTotalPages(5);
    } catch (error: any) {
      toast.error(error.message || 'Failed to load content');
    } finally {
      setIsLoading(false);
    }
  };

  const handleDelete = async (postId: string) => {
    if (!confirm('Are you sure you want to delete this content?')) return;
    
    try {
      await postApi.delete(postId);
      setPosts(prev => prev.filter(p => p.id !== postId));
      toast.success('Content deleted successfully');
    } catch (error: any) {
      toast.error(error.message || 'Failed to delete content');
    }
  };

  const filteredPosts = posts.filter(post => 
    post.content?.toLowerCase().includes(search.toLowerCase()) ||
    post.author.fullName?.toLowerCase().includes(search.toLowerCase()) ||
    post.author.username?.toLowerCase().includes(search.toLowerCase())
  );

  if (isLoading) {
    return (
      <div className="max-w-7xl mx-auto px-4 py-8 flex items-center justify-center min-h-[60vh]">
        <Loader2 className="w-8 h-8 animate-spin text-purple-500" />
      </div>
    );
  }

  return (
    <div className="max-w-7xl mx-auto px-4 py-8">
      {/* Header */}
      <div className="flex items-center gap-3 mb-6">
        <FileText className="w-8 h-8 text-purple-500" />
        <div>
          <h1 className="text-2xl font-bold text-primary">Content Review</h1>
          <p className="text-secondary">Review and moderate platform content</p>
        </div>
      </div>

      {/* Search */}
      <div className="relative mb-6">
        <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-secondary" />
        <input
          type="text"
          placeholder="Search content by text, author, or username..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="w-full pl-10 pr-4 py-2 bg-secondary text-primary border border-color rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent transition-all"
        />
      </div>

      {/* Content List */}
      {filteredPosts.length === 0 ? (
        <div className="text-center py-12">
          <CheckCircle className="w-12 h-12 mx-auto mb-4 text-green-500/30" />
          <p className="text-lg font-medium text-primary">No content to review</p>
          <p className="text-sm text-secondary mt-1">All content is clean</p>
        </div>
      ) : (
        <div className="space-y-4">
          {filteredPosts.map((post) => (
            <div key={post.id} className="bg-card rounded-2xl border border-color p-4 hover:border-purple-500/30 transition-all">
              <div className="flex items-start justify-between">
                <div className="flex-1">
                  <div className="flex items-center gap-3 mb-2">
                    <div className="w-8 h-8 rounded-full bg-gradient-to-br from-purple-500 to-purple-700 flex items-center justify-center text-white text-xs font-semibold">
                      {post.author.fullName?.charAt(0) || 'U'}
                    </div>
                    <div>
                      <p className="font-medium text-primary text-sm">{post.author.fullName}</p>
                      <p className="text-xs text-secondary">@{post.author.username}</p>
                    </div>
                    <span className="ml-auto text-xs text-secondary">
                      {new Date(post.createdAt).toLocaleDateString()}
                    </span>
                  </div>
                  <p className="text-primary text-sm mb-2">{post.content}</p>
                  {post.mediaUrls && post.mediaUrls.length > 0 && (
                    <div className="flex gap-2 mb-2">
                      <img
                        src={post.mediaUrls[0]}
                        alt="Post media"
                        className="w-20 h-20 object-cover rounded-lg"
                      />
                    </div>
                  )}
                  <div className="flex items-center gap-4 text-xs text-secondary">
                    <span>❤️ {post.likeCount}</span>
                    <span>💬 {post.commentCount}</span>
                    <span>🔄 {post.shareCount}</span>
                    <span className={`px-2 py-0.5 rounded-full ${
                      post.visibility === 'PUBLIC' 
                        ? 'bg-green-500/20 text-green-500' 
                        : 'bg-yellow-500/20 text-yellow-500'
                    }`}>
                      {post.visibility}
                    </span>
                  </div>
                </div>
                <div className="flex flex-col gap-2 ml-4">
                  <button
                    className="p-1.5 rounded-lg hover:bg-secondary transition-colors"
                    title="View post"
                  >
                    <Eye className="w-4 h-4 text-secondary" />
                  </button>
                  <button
                    onClick={() => handleDelete(post.id)}
                    className="p-1.5 rounded-lg hover:bg-red-500/10 text-secondary hover:text-red-500 transition-colors"
                    title="Delete post"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Pagination */}
      {totalPages > 1 && (
        <div className="flex items-center justify-between mt-6">
          <p className="text-sm text-secondary">
            Page {page} of {totalPages}
          </p>
          <div className="flex gap-2">
            <button
              onClick={() => setPage(p => Math.max(1, p - 1))}
              disabled={page === 1}
              className="p-2 rounded-lg bg-secondary text-secondary hover:bg-card hover:text-primary transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
            >
              <ChevronLeft className="w-4 h-4" />
            </button>
            <button
              onClick={() => setPage(p => Math.min(totalPages, p + 1))}
              disabled={page === totalPages}
              className="p-2 rounded-lg bg-secondary text-secondary hover:bg-card hover:text-primary transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
            >
              <ChevronRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
