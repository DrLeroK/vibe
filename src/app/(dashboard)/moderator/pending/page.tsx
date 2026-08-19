'use client';

import { useState, useEffect } from 'react';
import { postApi, commentApi } from '@/lib/api/endpoints';
import { Post, Comment } from '@/types';
import { 
  Clock, 
  CheckCircle, 
  XCircle,
  Eye,
  Loader2,
  FileText,
  MessageCircle,
  User,
  Calendar
} from 'lucide-react';
import toast from 'react-hot-toast';
import Link from 'next/link';

interface PendingItem {
  id: string;
  type: 'post' | 'comment';
  content: string;
  author: string;
  authorId: string;
  createdAt: string;
  reason?: string;
}

export default function ModeratorPendingPage() {
  const [pendingItems, setPendingItems] = useState<PendingItem[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [activeTab, setActiveTab] = useState<'posts' | 'comments'>('posts');

  useEffect(() => {
    loadPendingItems();
  }, [activeTab]);

  const loadPendingItems = async () => {
    setIsLoading(true);
    try {
      // In a real app, you'd fetch pending items from a moderation queue
      // For now, we'll use sample data
      const sampleItems: PendingItem[] = [
        {
          id: '1',
          type: 'post',
          content: 'This is a post that needs review before being published...',
          author: 'new_user_1',
          authorId: 'user1',
          createdAt: new Date(Date.now() - 1800000).toISOString(),
          reason: 'Contains external links',
        },
        {
          id: '2',
          type: 'post',
          content: 'Another post waiting for approval with media content...',
          author: 'new_user_2',
          authorId: 'user2',
          createdAt: new Date(Date.now() - 3600000).toISOString(),
          reason: 'Potential spam',
        },
      ];
      setPendingItems(sampleItems);
    } catch (error: any) {
      toast.error(error.message || 'Failed to load pending items');
    } finally {
      setIsLoading(false);
    }
  };

  const handleApprove = (itemId: string) => {
    setPendingItems(prev => prev.filter(item => item.id !== itemId));
    toast.success('Content approved');
  };

  const handleReject = (itemId: string) => {
    setPendingItems(prev => prev.filter(item => item.id !== itemId));
    toast.success('Content rejected');
  };

  const filteredItems = pendingItems.filter(item => 
    activeTab === 'posts' ? item.type === 'post' : item.type === 'comment'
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
        <Clock className="w-8 h-8 text-purple-500" />
        <div>
          <h1 className="text-2xl font-bold text-primary">Pending Approvals</h1>
          <p className="text-secondary">Review and approve content before publishing</p>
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
              {pendingItems.filter(i => i.type === 'post').length}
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
              {pendingItems.filter(i => i.type === 'comment').length}
            </span>
          </span>
        </button>
      </div>

      {/* Pending Items */}
      {filteredItems.length === 0 ? (
        <div className="text-center py-12">
          <CheckCircle className="w-12 h-12 mx-auto mb-4 text-green-500/30" />
          <p className="text-lg font-medium text-primary">All clear!</p>
          <p className="text-sm text-secondary mt-1">No pending {activeTab} to review</p>
        </div>
      ) : (
        <div className="space-y-4">
          {filteredItems.map((item) => (
            <div key={item.id} className="bg-card rounded-2xl border border-color p-4 hover:border-purple-500/30 transition-all">
              <div className="flex items-start justify-between">
                <div className="flex-1">
                  <div className="flex items-center gap-3 mb-2 flex-wrap">
                    <span className="flex items-center gap-1 text-sm font-medium text-primary">
                      {item.type === 'post' ? <FileText className="w-4 h-4" /> : <MessageCircle className="w-4 h-4" />}
                      {item.type === 'post' ? 'Post' : 'Comment'} #{item.id.slice(0, 8)}
                    </span>
                    <span className="text-xs text-secondary flex items-center gap-1">
                      <Calendar className="w-3 h-3" />
                      {new Date(item.createdAt).toLocaleDateString()}
                    </span>
                    {item.reason && (
                      <span className="px-2 py-0.5 text-xs bg-yellow-500/20 text-yellow-600 rounded-full">
                        {item.reason}
                      </span>
                    )}
                  </div>
                  
                  <div className="bg-secondary/30 rounded-lg p-3 mb-3">
                    <p className="text-sm text-primary">{item.content}</p>
                  </div>
                  
                  <div className="flex items-center gap-3 text-xs text-secondary">
                    <span className="flex items-center gap-1">
                      <User className="w-3 h-3" />
                      Author: <Link href={`/user/profile/${item.author}`} className="text-purple-500 hover:underline">{item.author}</Link>
                    </span>
                  </div>
                </div>
                
                <div className="flex flex-col gap-2 ml-4">
                  <button
                    onClick={() => handleApprove(item.id)}
                    className="px-3 py-1.5 bg-green-500/10 text-green-500 rounded-lg hover:bg-green-500/20 transition-colors text-sm flex items-center gap-1"
                  >
                    <CheckCircle className="w-3 h-3" />
                    Approve
                  </button>
                  <button
                    onClick={() => handleReject(item.id)}
                    className="px-3 py-1.5 bg-red-500/10 text-red-500 rounded-lg hover:bg-red-500/20 transition-colors text-sm flex items-center gap-1"
                  >
                    <XCircle className="w-3 h-3" />
                    Reject
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
