'use client';

import { useState, useEffect } from 'react';
import { Post as PostType, Comment } from '@/types';
import { Heart, MessageCircle, Share2, Bookmark, MoreHorizontal, Send, X, Flag } from 'lucide-react';
import { likeApi, bookmarkApi, commentApi, shareApi } from '@/lib/api/endpoints';
import toast from 'react-hot-toast';
import Link from 'next/link';
import { ReportModal } from '@/components/ui/ReportModal';
import { useAuth } from '@/hooks/useAuth';

interface PostProps {
  post: PostType;
  onUpdate: () => void;
}

export function Post({ post, onUpdate }: PostProps) {
  const { user } = useAuth();
  const [isLiked, setIsLiked] = useState(post.isLiked);
  const [likeCount, setLikeCount] = useState(post.likeCount);
  const [isBookmarked, setIsBookmarked] = useState(post.isBookmarked);
  const [showComments, setShowComments] = useState(false);
  const [commentText, setCommentText] = useState('');
  const [isCommenting, setIsCommenting] = useState(false);
  const [comments, setComments] = useState<Comment[]>([]);
  const [commentCount, setCommentCount] = useState(post.commentCount);
  const [isLoadingComments, setIsLoadingComments] = useState(false);
  const [showShareModal, setShowShareModal] = useState(false);
  const [shareCaption, setShareCaption] = useState('');
  const [isSharing, setIsSharing] = useState(false);
  const [showReportModal, setShowReportModal] = useState(false);
  const [showDropdown, setShowDropdown] = useState(false);

  const loadComments = async () => {
    setIsLoadingComments(true);
    try {
      const response = await commentApi.getPostComments(post.id);
      setComments(response.data || []);
    } catch (error) {
      console.error('Failed to load comments:', error);
    } finally {
      setIsLoadingComments(false);
    }
  };

  useEffect(() => {
    if (showComments) {
      loadComments();
    }
  }, [showComments]);

  const handleLike = async () => {
    try {
      const response = await likeApi.togglePost(post.id);
      setIsLiked(response.data.liked);
      setLikeCount(prev => response.data.liked ? prev + 1 : prev - 1);
    } catch (error) {
      toast.error('Failed to like post');
    }
  };

  const handleBookmark = async () => {
    try {
      const response = await bookmarkApi.toggle(post.id);
      setIsBookmarked(response.data.bookmarked);
      toast.success(response.data.bookmarked ? 'Saved!' : 'Removed from saved');
    } catch (error) {
      toast.error('Failed to save post');
    }
  };

  const handleComment = async () => {
    if (!commentText.trim()) return;
    setIsCommenting(true);
    try {
      await commentApi.create(post.id, commentText);
      setCommentText('');
      setCommentCount(prev => prev + 1);
      toast.success('Comment added!');
      if (showComments) {
        await loadComments();
      }
      onUpdate();
    } catch (error) {
      toast.error('Failed to add comment');
    } finally {
      setIsCommenting(false);
    }
  };

  const handleShare = async () => {
    setIsSharing(true);
    try {
      await shareApi.share(post.id, shareCaption || undefined);
      toast.success('Post shared successfully!');
      setShowShareModal(false);
      setShareCaption('');
      onUpdate();
    } catch (error) {
      toast.error('Failed to share post');
    } finally {
      setIsSharing(false);
    }
  };

  const handleDeleteComment = async (commentId: string) => {
    try {
      await commentApi.delete(commentId);
      setCommentCount(prev => prev - 1);
      await loadComments();
      toast.success('Comment deleted');
    } catch (error) {
      toast.error('Failed to delete comment');
    }
  };

  return (
    <div className="bg-card border border-color rounded-xl overflow-hidden">
      {/* Header */}
      <div className="flex items-center justify-between p-3">
        <Link href={`/user/profile/${post.author.username}`} className="flex items-center gap-3">
          <div className="w-8 h-8 rounded-full bg-gradient-to-br from-purple-500 to-purple-700 flex items-center justify-center text-white text-sm font-semibold">
            {post.author.fullName?.charAt(0) || 'U'}
          </div>
          <div>
            <p className="font-semibold text-sm text-primary">{post.author.fullName}</p>
            <p className="text-xs text-secondary">@{post.author.username}</p>
          </div>
        </Link>
        <div className="relative">
          <button 
            onClick={() => setShowDropdown(!showDropdown)}
            className="text-secondary hover:text-primary transition-colors"
          >
            <MoreHorizontal className="w-5 h-5" />
          </button>
          
          {showDropdown && (
            <div className="absolute right-0 top-full mt-1 w-48 bg-card border border-color rounded-xl shadow-lg py-1 z-10">
              <button
                onClick={() => {
                  setShowDropdown(false);
                  setShowReportModal(true);
                }}
                className="w-full flex items-center gap-2 px-4 py-2 text-sm text-red-500 hover:bg-secondary transition-colors"
              >
                <Flag className="w-4 h-4" />
                Report
              </button>
            </div>
          )}
        </div>
      </div>

      {/* Image */}
      {post.mediaUrls && post.mediaUrls.length > 0 && (
        <div className="relative aspect-square bg-secondary">
          <img
            src={post.mediaUrls[0]}
            alt="Post"
            className="w-full h-full object-cover"
          />
        </div>
      )}

      {/* Content */}
      {post.content && (
        <div className="px-3 py-2">
          <p className="text-sm text-primary">{post.content}</p>
        </div>
      )}

      {/* Actions */}
      <div className="flex items-center justify-between px-3 py-1.5 border-t border-color">
        <div className="flex items-center gap-1">
          <button
            onClick={handleLike}
            className={`p-1.5 rounded-lg transition-colors ${
              isLiked ? 'text-red-500' : 'text-secondary hover:text-red-500'
            }`}
          >
            <Heart className={`w-6 h-6 ${isLiked ? 'fill-red-500' : ''}`} />
          </button>
          <button
            onClick={() => setShowComments(!showComments)}
            className="p-1.5 rounded-lg text-secondary hover:text-primary transition-colors"
          >
            <MessageCircle className="w-6 h-6" />
          </button>
          <button
            onClick={() => setShowShareModal(true)}
            className="p-1.5 rounded-lg text-secondary hover:text-primary transition-colors"
          >
            <Share2 className="w-6 h-6" />
          </button>
        </div>
        <button
          onClick={handleBookmark}
          className={`p-1.5 rounded-lg transition-colors ${
            isBookmarked ? 'text-purple-500' : 'text-secondary hover:text-purple-500'
          }`}
        >
          <Bookmark className={`w-6 h-6 ${isBookmarked ? 'fill-purple-500' : ''}`} />
        </button>
      </div>

      {/* Like Count */}
      {likeCount > 0 && (
        <div className="px-3 pb-1">
          <span className="text-sm font-semibold text-primary">{likeCount} likes</span>
        </div>
      )}

      {/* Comment Count */}
      {commentCount > 0 && (
        <div className="px-3 pb-1">
          <button
            onClick={() => setShowComments(!showComments)}
            className="text-sm text-secondary hover:text-primary transition-colors"
          >
            View all {commentCount} comments
          </button>
        </div>
      )}

      {/* Comments Section */}
      {showComments && (
        <div className="px-3 pb-2 border-t border-color pt-2">
          {isLoadingComments ? (
            <div className="text-center py-4 text-secondary text-sm">Loading comments...</div>
          ) : comments.length === 0 ? (
            <div className="text-center py-4 text-secondary text-sm">No comments yet</div>
          ) : (
            <div className="space-y-2 max-h-60 overflow-y-auto">
              {comments.map((comment) => (
                <div key={comment.id} className="flex items-start gap-2">
                  <Link href={`/user/profile/${comment.author.username}`}>
                    <div className="w-6 h-6 rounded-full bg-gradient-to-br from-purple-500 to-purple-700 flex items-center justify-center text-white text-[10px] font-semibold flex-shrink-0">
                      {comment.author.fullName?.charAt(0) || 'U'}
                    </div>
                  </Link>
                  <div className="flex-1">
                    <div className="bg-secondary rounded-lg px-3 py-1.5">
                      <Link href={`/user/profile/${comment.author.username}`}>
                        <span className="font-semibold text-xs text-primary">{comment.author.fullName}</span>
                      </Link>
                      <p className="text-sm text-primary">{comment.content}</p>
                    </div>
                    <div className="flex items-center gap-3 mt-0.5 text-xs text-secondary">
                      <span>{new Date(comment.createdAt).toLocaleDateString()}</span>
                      <button className="hover:text-primary transition-colors">Like</button>
                      <button className="hover:text-primary transition-colors">Reply</button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}

          <div className="flex items-center gap-2 mt-3">
            <input
              type="text"
              value={commentText}
              onChange={(e) => setCommentText(e.target.value)}
              placeholder="Add a comment..."
              className="flex-1 px-3 py-1.5 bg-secondary text-primary border border-color rounded-full text-sm focus:outline-none focus:ring-2 focus:ring-purple-500"
              onKeyDown={(e) => {
                if (e.key === 'Enter') {
                  handleComment();
                }
              }}
            />
            <button
              onClick={handleComment}
              disabled={!commentText.trim() || isCommenting}
              className="p-1.5 text-purple-500 hover:text-purple-600 transition-colors disabled:opacity-50"
            >
              <Send className="w-5 h-5" />
            </button>
          </div>
        </div>
      )}

      {/* Timestamp */}
      <div className="px-3 pb-2">
        <span className="text-xs text-secondary">
          {new Date(post.createdAt).toLocaleDateString()}
        </span>
      </div>

      {/* Share Modal */}
      {showShareModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50 backdrop-blur-sm">
          <div className="bg-card rounded-2xl border border-color w-full max-w-md p-6 animate-slide-up">
            <div className="flex items-center justify-between mb-4">
              <h2 className="text-xl font-bold text-primary">Share Post</h2>
              <button
                onClick={() => setShowShareModal(false)}
                className="p-1 rounded-lg hover:bg-secondary transition-colors"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="space-y-4">
              <div>
                <label className="text-sm font-medium text-primary block mb-1">
                  Add a caption (optional)
                </label>
                <textarea
                  value={shareCaption}
                  onChange={(e) => setShareCaption(e.target.value)}
                  placeholder="What's on your mind?"
                  className="w-full px-4 py-2 bg-secondary text-primary border border-color rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent transition-all min-h-[80px] resize-none"
                />
              </div>

              <div className="flex gap-3 pt-4 border-t border-color">
                <button
                  onClick={handleShare}
                  disabled={isSharing}
                  className="flex-1 py-2.5 bg-gradient-to-r from-purple-500 to-purple-700 text-white font-medium rounded-lg hover:shadow-lg hover:shadow-purple-500/25 transition-all disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  {isSharing ? 'Sharing...' : 'Share'}
                </button>
                <button
                  onClick={() => setShowShareModal(false)}
                  className="px-6 py-2.5 bg-secondary text-primary rounded-lg hover:bg-card transition-colors border border-color"
                >
                  Cancel
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Report Modal */}
      <ReportModal
        isOpen={showReportModal}
        onClose={() => setShowReportModal(false)}
        targetId={post.id}
        targetType="post"
        targetName={`Post by ${post.author.fullName}`}
      />
    </div>
  );
}
