'use client';

import { useState, useEffect } from 'react';
import { storyApi } from '@/lib/api/endpoints';
import { Story, StoryGroup } from '@/types';
import { 
  Clock, 
  Eye, 
  Plus, 
  X, 
  ChevronLeft,
  ChevronRight,
  Loader2
} from 'lucide-react';
import toast from 'react-hot-toast';
import Link from 'next/link';

export default function StoriesPage() {
  const [storyGroups, setStoryGroups] = useState<StoryGroup[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [showCreateStory, setShowCreateStory] = useState(false);
  const [storyMediaUrl, setStoryMediaUrl] = useState('');
  const [storyCaption, setStoryCaption] = useState('');
  const [selectedStory, setSelectedStory] = useState<Story | null>(null);
  const [currentStoryIndex, setCurrentStoryIndex] = useState(0);
  const [currentGroupIndex, setCurrentGroupIndex] = useState(0);
  const [progress, setProgress] = useState(0);
  const [isViewing, setIsViewing] = useState(false);

  useEffect(() => {
    loadStories();
  }, []);

  useEffect(() => {
    if (isViewing && selectedStory) {
      const timer = setInterval(() => {
        setProgress(prev => {
          if (prev >= 100) {
            clearInterval(timer);
            nextStory();
            return 0;
          }
          return prev + 2;
        });
      }, 100);
      return () => clearInterval(timer);
    }
  }, [isViewing, selectedStory]);

  const loadStories = async () => {
    try {
      const response = await storyApi.getActive();
      setStoryGroups(response.data || []);
    } catch (error: any) {
      toast.error(error.message || 'Failed to load stories');
    } finally {
      setIsLoading(false);
    }
  };

  const handleCreateStory = async () => {
    if (!storyMediaUrl.trim()) {
      toast.error('Please add a media URL');
      return;
    }

    try {
      await storyApi.create(storyMediaUrl, storyCaption);
      toast.success('Story created!');
      setStoryMediaUrl('');
      setStoryCaption('');
      setShowCreateStory(false);
      loadStories();
    } catch (error: any) {
      toast.error(error.message || 'Failed to create story');
    }
  };

  const handleViewStory = async (storyId: string) => {
    try {
      await storyApi.view(storyId);
    } catch (error: any) {
      console.error('Failed to view story:', error);
    }
  };

  const openStoryViewer = (groupIndex: number, storyIndex: number) => {
    const group = storyGroups[groupIndex];
    if (!group) return;
    
    setCurrentGroupIndex(groupIndex);
    setCurrentStoryIndex(storyIndex);
    setSelectedStory(group.stories[storyIndex]);
    setIsViewing(true);
    setProgress(0);
    handleViewStory(group.stories[storyIndex].id);
  };

  const nextStory = () => {
    const group = storyGroups[currentGroupIndex];
    if (!group) return;
    
    if (currentStoryIndex < group.stories.length - 1) {
      const nextIndex = currentStoryIndex + 1;
      setCurrentStoryIndex(nextIndex);
      setSelectedStory(group.stories[nextIndex]);
      setProgress(0);
      handleViewStory(group.stories[nextIndex].id);
    } else if (currentGroupIndex < storyGroups.length - 1) {
      const nextGroupIndex = currentGroupIndex + 1;
      const nextGroup = storyGroups[nextGroupIndex];
      setCurrentGroupIndex(nextGroupIndex);
      setCurrentStoryIndex(0);
      setSelectedStory(nextGroup.stories[0]);
      setProgress(0);
      handleViewStory(nextGroup.stories[0].id);
    } else {
      setIsViewing(false);
      setSelectedStory(null);
      setProgress(0);
    }
  };

  const previousStory = () => {
    if (currentStoryIndex > 0) {
      const prevIndex = currentStoryIndex - 1;
      const group = storyGroups[currentGroupIndex];
      setCurrentStoryIndex(prevIndex);
      setSelectedStory(group.stories[prevIndex]);
      setProgress(0);
    } else if (currentGroupIndex > 0) {
      const prevGroupIndex = currentGroupIndex - 1;
      const prevGroup = storyGroups[prevGroupIndex];
      setCurrentGroupIndex(prevGroupIndex);
      setCurrentStoryIndex(prevGroup.stories.length - 1);
      setSelectedStory(prevGroup.stories[prevGroup.stories.length - 1]);
      setProgress(0);
    }
  };

  if (isLoading) {
    return (
      <div className="max-w-4xl mx-auto px-4 pt-4 pb-24 md:pb-4 flex items-center justify-center min-h-[60vh]">
        <Loader2 className="w-8 h-8 animate-spin text-purple-500" />
      </div>
    );
  }

  return (
    <div className="max-w-4xl mx-auto px-4 pt-4 pb-24 md:pb-4">
      <div className="flex items-center justify-between mb-6">
        <div className="flex items-center gap-3">
          <Clock className="w-6 h-6 text-purple-500" />
          <h1 className="text-2xl font-bold text-primary">Stories</h1>
        </div>
        <button
          onClick={() => setShowCreateStory(true)}
          className="px-4 py-2 bg-gradient-to-r from-purple-500 to-purple-700 text-white font-medium rounded-lg hover:shadow-lg hover:shadow-purple-500/25 transition-all flex items-center gap-2"
        >
          <Plus className="w-4 h-4" />
          Add Story
        </button>
      </div>

      {/* Stories Grid */}
      {storyGroups.length === 0 ? (
        <div className="text-center py-12">
          <Clock className="w-12 h-12 mx-auto mb-4 text-secondary opacity-30" />
          <h3 className="text-lg font-semibold text-primary">No active stories</h3>
          <p className="text-secondary mt-2">Create your first story!</p>
        </div>
      ) : (
        <div className="space-y-6">
          {storyGroups.map((group, groupIndex) => (
            <div key={group.author.id} className="bg-card rounded-2xl border border-color p-4 hover:border-purple-500/30 transition-all">
              <div className="flex items-center gap-3 mb-4">
                {group.author.avatarUrl ? (
                  <img
                    src={group.author.avatarUrl}
                    alt={group.author.fullName}
                    className="w-10 h-10 rounded-full object-cover border-2 border-purple-500/20"
                  />
                ) : (
                  <div className="w-10 h-10 rounded-full bg-gradient-to-br from-purple-500 to-purple-700 flex items-center justify-center text-white font-semibold text-sm">
                    {group.author.fullName?.charAt(0) || 'U'}
                  </div>
                )}
                <div>
                  <p className="font-semibold text-primary">{group.author.fullName}</p>
                  <p className="text-sm text-secondary">@{group.author.username}</p>
                </div>
                {!group.allViewed && (
                  <span className="ml-auto px-2 py-0.5 text-xs bg-purple-500 text-white rounded-full">
                    New
                  </span>
                )}
              </div>

              <div className="grid grid-cols-3 md:grid-cols-5 gap-3">
                {group.stories.map((story, storyIndex) => (
                  <div
                    key={story.id}
                    className={`relative aspect-square rounded-xl overflow-hidden cursor-pointer group transition-transform hover:scale-105 ${
                      story.isViewed ? 'opacity-70' : ''
                    }`}
                    onClick={() => openStoryViewer(groupIndex, storyIndex)}
                  >
                    <img
                      src={story.mediaUrl}
                      alt={story.caption || 'Story'}
                      className="w-full h-full object-cover"
                    />
                    {story.isViewed && (
                      <div className="absolute inset-0 bg-black/40 flex items-center justify-center">
                        <Eye className="w-5 h-5 text-white/70" />
                      </div>
                    )}
                    {!story.isViewed && (
                      <div className="absolute top-2 left-2 w-2 h-2 bg-purple-500 rounded-full" />
                    )}
                    {story.caption && (
                      <div className="absolute bottom-0 left-0 right-0 p-2 bg-gradient-to-t from-black/60 to-transparent">
                        <p className="text-white text-xs truncate">{story.caption}</p>
                      </div>
                    )}
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Create Story Modal */}
      {showCreateStory && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50 backdrop-blur-sm">
          <div className="bg-card rounded-2xl border border-color w-full max-w-md p-6 animate-slide-up">
            <div className="flex items-center justify-between mb-4">
              <h2 className="text-xl font-bold text-primary">Create Story</h2>
              <button
                onClick={() => setShowCreateStory(false)}
                className="p-1 rounded-lg hover:bg-secondary transition-colors"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="space-y-4">
              <div>
                <label className="text-sm font-medium text-primary block mb-1">
                  Media URL
                </label>
                <input
                  type="url"
                  value={storyMediaUrl}
                  onChange={(e) => setStoryMediaUrl(e.target.value)}
                  placeholder="https://example.com/image.jpg"
                  className="w-full px-4 py-2 bg-secondary text-primary border border-color rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent transition-all"
                />
                <p className="text-xs text-secondary mt-1">Image or video URL</p>
              </div>

              <div>
                <label className="text-sm font-medium text-primary block mb-1">
                  Caption (optional)
                </label>
                <input
                  type="text"
                  value={storyCaption}
                  onChange={(e) => setStoryCaption(e.target.value)}
                  placeholder="Add a caption..."
                  maxLength={200}
                  className="w-full px-4 py-2 bg-secondary text-primary border border-color rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent transition-all"
                />
                <p className="text-xs text-secondary mt-1">{storyCaption.length}/200 characters</p>
              </div>

              <div className="flex gap-3 pt-4 border-t border-color">
                <button
                  onClick={handleCreateStory}
                  disabled={!storyMediaUrl.trim()}
                  className="flex-1 py-2.5 bg-gradient-to-r from-purple-500 to-purple-700 text-white font-medium rounded-lg hover:shadow-lg hover:shadow-purple-500/25 transition-all disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  Post Story
                </button>
                <button
                  onClick={() => setShowCreateStory(false)}
                  className="px-6 py-2.5 bg-secondary text-primary rounded-lg hover:bg-card transition-colors border border-color"
                >
                  Cancel
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Story Viewer Modal */}
      {isViewing && selectedStory && (
        <div
          className="fixed inset-0 z-50 bg-black/95 flex items-center justify-center"
          onClick={(e) => {
            if (e.target === e.currentTarget) {
              setIsViewing(false);
              setSelectedStory(null);
              setProgress(0);
            }
          }}
        >
          <div className="relative w-full max-w-lg mx-auto p-4">
            {/* Progress Bar */}
            <div className="absolute top-4 left-4 right-4 flex gap-1 z-10">
              {storyGroups[currentGroupIndex]?.stories.map((_, idx) => (
                <div
                  key={idx}
                  className="h-0.5 flex-1 bg-white/30 rounded-full overflow-hidden"
                >
                  <div
                    className="h-full bg-white transition-all duration-100"
                    style={{
                      width: idx === currentStoryIndex ? `${progress}%` : idx < currentStoryIndex ? '100%' : '0%'
                    }}
                  />
                </div>
              ))}
            </div>

            {/* User Info */}
            <div className="absolute top-12 left-4 right-4 flex items-center gap-3 z-10">
              <button
                onClick={() => setIsViewing(false)}
                className="text-white hover:text-purple-400 transition-colors"
              >
                <X className="w-6 h-6" />
              </button>
              <div className="flex items-center gap-2">
                <div className="w-8 h-8 rounded-full bg-gradient-to-br from-purple-500 to-purple-700 flex items-center justify-center text-white text-sm font-semibold">
                  {storyGroups[currentGroupIndex]?.author.fullName?.charAt(0) || 'U'}
                </div>
                <div>
                  <p className="text-white text-sm font-semibold">
                    {storyGroups[currentGroupIndex]?.author.fullName}
                  </p>
                  <p className="text-white/60 text-xs">
                    {new Date(selectedStory.createdAt).toLocaleTimeString([], {
                      hour: '2-digit',
                      minute: '2-digit'
                    })}
                  </p>
                </div>
              </div>
            </div>

            {/* Story Content */}
            <div className="relative h-[80vh] flex items-center justify-center">
              <img
                src={selectedStory.mediaUrl}
                alt={selectedStory.caption || 'Story'}
                className="max-h-full max-w-full object-contain rounded-xl"
              />
              {selectedStory.caption && (
                <div className="absolute bottom-4 left-4 right-4 p-4 bg-black/50 rounded-xl">
                  <p className="text-white text-center">{selectedStory.caption}</p>
                </div>
              )}
            </div>

            {/* Navigation Buttons */}
            <button
              onClick={previousStory}
              className="absolute left-0 top-1/2 -translate-y-1/2 p-4 hover:bg-white/10 transition-colors rounded-r-full"
            >
              <ChevronLeft className="w-8 h-8 text-white/70" />
            </button>
            <button
              onClick={nextStory}
              className="absolute right-0 top-1/2 -translate-y-1/2 p-4 hover:bg-white/10 transition-colors rounded-l-full"
            >
              <ChevronRight className="w-8 h-8 text-white/70" />
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
