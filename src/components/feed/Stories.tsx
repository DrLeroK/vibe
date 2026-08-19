'use client';

import { useState, useEffect } from 'react';
import { storyApi } from '@/lib/api/endpoints';
import { StoryGroup } from '@/types';
import { Plus, Loader2 } from 'lucide-react';
import Link from 'next/link';

export function Stories() {
  const [storyGroups, setStoryGroups] = useState<StoryGroup[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    loadStories();
  }, []);

  const loadStories = async () => {
    try {
      const response = await storyApi.getActive();
      setStoryGroups(response.data || []);
    } catch (error) {
      console.error('Failed to load stories:', error);
    } finally {
      setIsLoading(false);
    }
  };

  if (isLoading) {
    return (
      <div className="flex items-center justify-center py-4">
        <Loader2 className="w-6 h-6 animate-spin text-purple-500" />
      </div>
    );
  }

  return (
    <div className="bg-card border border-color rounded-xl p-4 mb-6 overflow-x-auto">
      <div className="flex gap-4">
        {/* Create Story Button */}
        <Link href="/user/stories" className="flex flex-col items-center gap-1 flex-shrink-0">
          <div className="w-16 h-16 rounded-full bg-gradient-to-br from-purple-500 to-purple-700 flex items-center justify-center text-white border-2 border-purple-500 cursor-pointer hover:scale-105 transition-transform">
            <Plus className="w-6 h-6" />
          </div>
          <span className="text-xs text-secondary">Create</span>
        </Link>

        {/* User Stories */}
        {storyGroups.map((group) => (
          <Link
            key={group.author.id}
            href={`/user/stories`}
            className="flex flex-col items-center gap-1 flex-shrink-0 group cursor-pointer"
          >
            <div className={`relative w-16 h-16 rounded-full p-0.5 ${
              !group.allViewed ? 'bg-gradient-to-br from-purple-500 to-pink-500' : 'bg-secondary'
            }`}>
              <div className="w-full h-full rounded-full bg-card p-0.5">
                {group.author.avatarUrl ? (
                  <img
                    src={group.author.avatarUrl}
                    alt={group.author.fullName}
                    className="w-full h-full rounded-full object-cover"
                  />
                ) : (
                  <div className="w-full h-full rounded-full bg-gradient-to-br from-purple-500 to-purple-700 flex items-center justify-center text-white text-lg font-semibold">
                    {group.author.fullName?.charAt(0) || 'U'}
                  </div>
                )}
              </div>
              {!group.allViewed && (
                <span className="absolute -top-0.5 -right-0.5 w-3.5 h-3.5 bg-purple-500 rounded-full border-2 border-card" />
              )}
            </div>
            <span className="text-xs text-secondary truncate max-w-[64px]">
              {group.author.username}
            </span>
          </Link>
        ))}
      </div>
    </div>
  );
}
