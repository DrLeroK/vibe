'use client';

import { useState } from 'react';
import { useAuth } from '@/hooks/useAuth';
import { userApi } from '@/lib/api/endpoints';
import { 
  Lock, 
  LogOut,
  Loader2,
  User,
  Settings as SettingsIcon
} from 'lucide-react';
import toast from 'react-hot-toast';
import Link from 'next/link';

export default function SettingsPage() {
  const { user, logout } = useAuth();
  const [isLoading, setIsLoading] = useState(false);
  const [passwordData, setPasswordData] = useState({
    oldPassword: '',
    newPassword: '',
    confirmPassword: '',
  });

  const handlePasswordChange = async (e: React.FormEvent) => {
    e.preventDefault();
    if (passwordData.newPassword !== passwordData.confirmPassword) {
      toast.error('Passwords do not match');
      return;
    }

    if (passwordData.newPassword.length < 6) {
      toast.error('Password must be at least 6 characters');
      return;
    }

    setIsLoading(true);
    try {
      await userApi.changePassword(passwordData.oldPassword, passwordData.newPassword);
      toast.success('Password changed successfully!');
      setPasswordData({ oldPassword: '', newPassword: '', confirmPassword: '' });
    } catch (error: any) {
      toast.error(error.message || 'Failed to change password');
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="max-w-2xl mx-auto px-4 pt-4 pb-24 md:pb-4">
      <div className="flex items-center gap-3 mb-6">
        <SettingsIcon className="w-6 h-6 text-purple-500" />
        <h1 className="text-2xl font-bold text-primary">Settings</h1>
      </div>

      <div className="space-y-6">
        {/* Profile Info */}
        <div className="bg-card rounded-2xl border border-color p-6">
          <div className="flex items-center gap-3 mb-4">
            <div className="p-2 rounded-lg bg-purple-500/10">
              <User className="w-5 h-5 text-purple-500" />
            </div>
            <h2 className="text-lg font-semibold text-primary">Profile</h2>
          </div>
          <div className="space-y-2">
            <div className="flex justify-between py-2 border-b border-color">
              <span className="text-secondary">Full Name</span>
              <span className="text-primary font-medium">{user?.fullName}</span>
            </div>
            <div className="flex justify-between py-2 border-b border-color">
              <span className="text-secondary">Username</span>
              <span className="text-primary font-medium">@{user?.username}</span>
            </div>
            <div className="flex justify-between py-2">
              <span className="text-secondary">Email</span>
              <span className="text-primary font-medium">{user?.email}</span>
            </div>
          </div>
          <Link href="/user/profile/edit">
            <button className="mt-4 px-4 py-2 bg-secondary text-primary rounded-lg hover:bg-card transition-colors border border-color text-sm">
              Edit Profile
            </button>
          </Link>
        </div>

        {/* Change Password */}
        <div className="bg-card rounded-2xl border border-color p-6">
          <div className="flex items-center gap-3 mb-4">
            <div className="p-2 rounded-lg bg-purple-500/10">
              <Lock className="w-5 h-5 text-purple-500" />
            </div>
            <h2 className="text-lg font-semibold text-primary">Change Password</h2>
          </div>

          <form onSubmit={handlePasswordChange} className="space-y-4">
            <div>
              <label className="text-sm font-medium text-primary block mb-1">
                Current Password
              </label>
              <input
                type="password"
                value={passwordData.oldPassword}
                onChange={(e) => setPasswordData(prev => ({ ...prev, oldPassword: e.target.value }))}
                required
                className="w-full px-4 py-2 bg-secondary text-primary border border-color rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent transition-all"
              />
            </div>
            <div>
              <label className="text-sm font-medium text-primary block mb-1">
                New Password
              </label>
              <input
                type="password"
                value={passwordData.newPassword}
                onChange={(e) => setPasswordData(prev => ({ ...prev, newPassword: e.target.value }))}
                required
                minLength={6}
                className="w-full px-4 py-2 bg-secondary text-primary border border-color rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent transition-all"
              />
            </div>
            <div>
              <label className="text-sm font-medium text-primary block mb-1">
                Confirm New Password
              </label>
              <input
                type="password"
                value={passwordData.confirmPassword}
                onChange={(e) => setPasswordData(prev => ({ ...prev, confirmPassword: e.target.value }))}
                required
                className="w-full px-4 py-2 bg-secondary text-primary border border-color rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent transition-all"
              />
            </div>
            <button
              type="submit"
              disabled={isLoading}
              className="px-6 py-2 bg-gradient-to-r from-purple-500 to-purple-700 text-white font-medium rounded-lg hover:shadow-lg hover:shadow-purple-500/25 transition-all disabled:opacity-50 disabled:cursor-not-allowed flex items-center gap-2"
            >
              {isLoading ? (
                <>
                  <Loader2 className="w-4 h-4 animate-spin" />
                  Updating...
                </>
              ) : (
                'Update Password'
              )}
            </button>
          </form>
        </div>

        {/* Logout Button */}
        <button
          onClick={() => {
            logout();
            toast.success('Logged out successfully');
          }}
          className="w-full flex items-center justify-center gap-2 p-4 bg-red-500/10 text-red-500 rounded-xl hover:bg-red-500/20 transition-colors border border-red-500/20"
        >
          <LogOut className="w-5 h-5" />
          <span className="font-medium">Logout</span>
        </button>
      </div>
    </div>
  );
}
