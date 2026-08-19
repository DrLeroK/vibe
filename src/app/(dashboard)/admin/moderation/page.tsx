'use client';

import { useState, useEffect } from 'react';
import { adminApi, postApi, commentApi } from '@/lib/api/endpoints';
import { Post, Comment } from '@/types';
import { 
  Shield, 
  AlertTriangle, 
  CheckCircle, 
  XCircle,
  Eye,
  Trash2,
  Loader2,
  Flag,
  MessageCircle,
  FileText
} from 'lucide-react';
import toast from 'react-hot-toast';

type ContentType = 'posts' | 'comments';

export default function AdminModerationPage() {
  const [activeTab, setActiveTab] = useState<ContentType>('posts');
  const [posts, setPosts] = useState<Post[]>([]);
  const [comments, setComments] = useState<Comment[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    loadContent();
  }, [activeTab]);

  const loadContent = async () => {
    setIsLoading(true);
    try {
      if (activeTab === 'posts') {
        const response = await postApi.getFeed(1, 50);
        setPosts(response.data || []);
      } else {
        // Fetch comments - we need to get them from posts or a dedicated endpoint
        // Since there's no direct "get all comments" endpoint, we'll fetch from posts
        const feedResponse = await postApi.getFeed(1, 50);
        const allComments: Comment[] = [];
        
        // For each post, fetch its comments
        for (const post of (feedResponse.data || [])) {
          try {
            const commentResponse = await commentApi.getPostComments(post.id, 1, 10);
            if (commentResponse.data && commentResponse.data.length > 0) {
              allComments.push(...commentResponse.data);
            }
          } catch (e) {
            // Skip posts that fail
          }
        }
        
        setComments(allComments);
      }
    } catch (error: any) {
      toast.error(error.message || 'Failed to load content');
    } finally {
      setIsLoading(false);
    }
  };

  const handleDeletePost = async (postId: string) => {
    if (!confirm('Are you sure you want to delete this post?')) return;
    
    try {
      await postApi.delete(postId);
      setPosts(prev => prev.filter(p => p.id !== postId));
      toast.success('Post deleted successfully');
    } catch (error: any) {
      toast.error(error.message || 'Failed to delete post');
    }
  };

  const handleDeleteComment = async (commentId: string) => {
    if (!confirm('Are you sure you want to delete this comment?')) return;
    
    try {
      await commentApi.delete(commentId);
      setComments(prev => prev.filter(c => c.id !== commentId));
      toast.success('Comment deleted successfully');
    } catch (error: any) {
      toast.error(error.message || 'Failed to delete comment');
    }
  };

  if (isLoading) {
    return (
      <div className="flex items-center justify-center min-h-[60vh]">
        <Loader2 className="w-8 h-8 animate-spin text-purple-500" />
      </div>
    );
  }

  return (
    <div className="p-4 md:p-6">
      {/* Header */}
      <div className="flex items-center gap-3 mb-6">
        <Shield className="w-8 h-8 text-purple-500" />
        <div>
          <h1 className="text-2xl font-bold text-primary">Content Moderation</h1>
          <p className="text-secondary">Review and manage reported content</p>
        </div>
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
            <FileText className="w-4 h-4" />
            Posts
            <span className="px-1.5 py-0.5 text-xs bg-secondary rounded-full">
              {posts.length}
            </span>
          </span>
        </button>
        <button
          onClick={() => setActiveTab('comments')}
          className={`px-4 py-2 text-sm font-medium transition-colors relative ${
            activeTab === 'comments'
              ? 'text-primary border-b-2 border-purple-500'
              : 'text-secondary hover:text-primary'
          }`}
        >
          <span className="flex items-center gap-2">
            <MessageCircle className="w-4 h-4" />
            Comments
            <span className="px-1.5 py-0.5 text-xs bg-secondary rounded-full">
              {comments.length}
            </span>
          </span>
        </button>
      </div>

      {/* Content List */}
      {activeTab === 'posts' ? (
        <div className="space-y-4">
          {posts.length === 0 ? (
            <div className="text-center py-12 text-secondary">
              <CheckCircle className="w-12 h-12 mx-auto mb-4 text-green-500/30" />
              <p className="text-lg font-medium text-primary">All posts are clean!</p>
              <p className="text-sm mt-1">No posts require moderation</p>
            </div>
          ) : (
            posts.map((post) => (
              <div key={post.id} className="bg-card rounded-xl border border-color p-4 hover:border-purple-500/30 transition-all">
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
                    <p className="text-primary text-sm">{post.content}</p>
                    {post.mediaUrls && post.mediaUrls.length > 0 && (
                      <div className="mt-2">
                        <img
                          src={post.mediaUrls[0]}
                          alt="Post media"
                          className="w-32 h-32 object-cover rounded-lg"
                        />
                      </div>
                    )}
                    <div className="flex items-center gap-4 mt-3 text-xs text-secondary">
                      <span>❤️ {post.likeCount}</span>
                      <span>💬 {post.commentCount}</span>
                      <span>🔄 {post.shareCount}</span>
                    </div>
                  </div>
                  <div className="flex items-start gap-2 ml-4">
                    <button
                      className="p-1.5 rounded-lg hover:bg-secondary transition-colors"
                      title="View post"
                    >
                      <Eye className="w-4 h-4 text-secondary" />
                    </button>
                    <button
                      onClick={() => handleDeletePost(post.id)}
                      className="p-1.5 rounded-lg hover:bg-red-500/10 text-secondary hover:text-red-500 transition-colors"
                      title="Delete post"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              </div>
            ))
          )}
        </div>
      ) : (
        <div className="space-y-4">
          {comments.length === 0 ? (
            <div className="text-center py-12 text-secondary">
              <CheckCircle className="w-12 h-12 mx-auto mb-4 text-green-500/30" />
              <p className="text-lg font-medium text-primary">All comments are clean!</p>
              <p className="text-sm mt-1">No comments require moderation</p>
            </div>
          ) : (
            comments.map((comment) => (
              <div key={comment.id} className="bg-card rounded-xl border border-color p-4 hover:border-purple-500/30 transition-all">
                <div className="flex items-start justify-between">
                  <div className="flex-1">
                    <div className="flex items-center gap-3 mb-2">
                      <div className="w-8 h-8 rounded-full bg-gradient-to-br from-purple-500 to-purple-700 flex items-center justify-center text-white text-xs font-semibold">
                        {comment.author.fullName?.charAt(0) || 'U'}
                      </div>
                      <div>
                        <p className="font-medium text-primary text-sm">{comment.author.fullName}</p>
                        <p className="text-xs text-secondary">@{comment.author.username}</p>
                      </div>
                      <span className="ml-auto text-xs text-secondary">
                        {new Date(comment.createdAt).toLocaleDateString()}
                      </span>
                    </div>
                    <p className="text-primary text-sm">{comment.content}</p>
                    <div className="flex items-center gap-4 mt-2 text-xs text-secondary">
                      <span>❤️ {comment.likes || 0}</span>
                    </div>
                  </div>
                  <div className="flex items-start gap-2 ml-4">
                    <button
                      onClick={() => handleDeleteComment(comment.id)}
                      className="p-1.5 rounded-lg hover:bg-red-500/10 text-secondary hover:text-red-500 transition-colors"
                      title="Delete comment"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              </div>
            ))
          )}
        </div>
      )}
    </div>
  );
}
