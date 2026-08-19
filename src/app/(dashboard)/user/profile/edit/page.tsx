'use client';

import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { useAuth } from '@/hooks/useAuth';
import { userApi } from '@/lib/api/endpoints';
import { User } from '@/types';
import { ArrowLeft, Save, Camera } from 'lucide-react';
import toast from 'react-hot-toast';
import Link from 'next/link';

export default function EditProfilePage() {
  const router = useRouter();
  const { user, setUser } = useAuth();
  const [isLoading, setIsLoading] = useState(false);
  const [formData, setFormData] = useState({
    fullName: '',
    bio: '',
    avatarUrl: '',
    coverUrl: '',
    isPrivate: false,
  });

  useEffect(() => {
    if (user) {
      setFormData({
        fullName: user.fullName || '',
        bio: user.bio || '',
        avatarUrl: user.avatarUrl || '',
        coverUrl: user.coverUrl || '',
        isPrivate: user.isPrivate || false,
      });
    }
  }, [user]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);

    try {
      const response = await userApi.updateProfile(formData);
      setUser(response.data);
      toast.success('Profile updated successfully!');
      router.push('/user/profile');
    } catch (error: any) {
      toast.error(error.message || 'Failed to update profile');
    } finally {
      setIsLoading(false);
    }
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value, type } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: type === 'checkbox' ? (e.target as HTMLInputElement).checked : value,
    }));
  };

  return (
    <div className="max-w-2xl mx-auto px-4 py-8">
      <div className="flex items-center gap-4 mb-6">
        <Link href="/user/profile" className="p-2 rounded-lg hover:bg-secondary transition-colors">
          <ArrowLeft className="w-5 h-5" />
        </Link>
        <h1 className="text-2xl font-bold text-primary">Edit Profile</h1>
      </div>

      <div className="bg-card rounded-2xl border border-color p-6">
        <form onSubmit={handleSubmit} className="space-y-6">
          {/* Avatar */}
          <div>
            <label className="text-sm font-medium text-primary block mb-1">
              Profile Picture
            </label>
            <div className="flex items-center gap-4">
              <div className="w-20 h-20 rounded-full bg-gradient-to-br from-purple-500 to-purple-700 flex items-center justify-center text-white text-2xl font-bold">
                {formData.fullName?.charAt(0) || 'U'}
              </div>
              <div className="flex-1">
                <input
                  type="text"
                  name="avatarUrl"
                  value={formData.avatarUrl}
                  onChange={handleChange}
                  placeholder="Image URL"
                  className="w-full px-4 py-2 bg-secondary text-primary border border-color rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent transition-all"
                />
                <p className="text-xs text-secondary mt-1">Enter a URL for your profile picture</p>
              </div>
            </div>
          </div>

          {/* Cover Photo */}
          <div>
            <label className="text-sm font-medium text-primary block mb-1">
              Cover Photo
            </label>
            <input
              type="text"
              name="coverUrl"
              value={formData.coverUrl}
              onChange={handleChange}
              placeholder="Cover image URL"
              className="w-full px-4 py-2 bg-secondary text-primary border border-color rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent transition-all"
            />
            <p className="text-xs text-secondary mt-1">Enter a URL for your cover photo</p>
          </div>

          {/* Full Name */}
          <div>
            <label className="text-sm font-medium text-primary block mb-1">
              Full Name
            </label>
            <input
              type="text"
              name="fullName"
              value={formData.fullName}
              onChange={handleChange}
              required
              className="w-full px-4 py-2 bg-secondary text-primary border border-color rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent transition-all"
            />
          </div>

          {/* Bio */}
          <div>
            <label className="text-sm font-medium text-primary block mb-1">
              Bio
            </label>
            <textarea
              name="bio"
              value={formData.bio}
              onChange={handleChange}
              rows={4}
              maxLength={300}
              placeholder="Tell people about yourself..."
              className="w-full px-4 py-2 bg-secondary text-primary border border-color rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent transition-all resize-none"
            />
            <p className="text-xs text-secondary mt-1">{formData.bio.length}/300 characters</p>
          </div>

          {/* Privacy */}
          <div className="flex items-center justify-between p-4 bg-secondary rounded-lg border border-color">
            <div>
              <p className="font-medium text-primary">Private Account</p>
              <p className="text-sm text-secondary">Only people you approve can follow you</p>
            </div>
            <label className="relative inline-flex items-center cursor-pointer">
              <input
                type="checkbox"
                name="isPrivate"
                checked={formData.isPrivate}
                onChange={(e) => setFormData(prev => ({ ...prev, isPrivate: e.target.checked }))}
                className="sr-only peer"
              />
              <div className="w-11 h-6 bg-gray-200 peer-focus:outline-none peer-focus:ring-4 peer-focus:ring-purple-500/20 rounded-full peer dark:bg-gray-700 peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all dark:border-gray-600 peer-checked:bg-purple-500"></div>
            </label>
          </div>

          {/* Actions */}
          <div className="flex gap-3 pt-4 border-t border-color">
            <button
              type="submit"
              disabled={isLoading}
              className="flex-1 py-2.5 bg-gradient-to-r from-purple-500 to-purple-700 text-white font-medium rounded-lg hover:shadow-lg hover:shadow-purple-500/25 transition-all flex items-center justify-center gap-2 disabled:opacity-50 disabled:cursor-not-allowed"
            >
              <Save className="w-4 h-4" />
              {isLoading ? 'Saving...' : 'Save Changes'}
            </button>
            <Link href="/user/profile">
              <button type="button" className="px-6 py-2.5 bg-secondary text-primary rounded-lg hover:bg-card transition-colors border border-color">
                Cancel
              </button>
            </Link>
          </div>
        </form>
      </div>
    </div>
  );
}
