'use client';

import { useState } from 'react';
import { 
  Settings, 
  Shield, 
  Bell, 
  Globe, 
  Lock, 
  User,
  Save,
  Loader2
} from 'lucide-react';
import toast from 'react-hot-toast';

export default function AdminSettingsPage() {
  const [isLoading, setIsLoading] = useState(false);
  const [settings, setSettings] = useState({
    siteName: 'Vibe',
    siteDescription: 'Connect, Share & Vibe Together',
    registrationEnabled: true,
    moderationMode: 'auto',
    defaultUserRole: 'USER',
    maxUploadSize: 20,
    allowedFileTypes: ['image/jpeg', 'image/png', 'image/gif', 'video/mp4'],
  });

  const handleSave = async () => {
    setIsLoading(true);
    try {
      // In real app, save to backend
      await new Promise(resolve => setTimeout(resolve, 1000));
      toast.success('Settings saved successfully!');
    } catch (error: any) {
      toast.error(error.message || 'Failed to save settings');
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="max-w-4xl mx-auto px-4 py-8">
      {/* Header */}
      <div className="flex items-center gap-3 mb-6">
        <Settings className="w-8 h-8 text-purple-500" />
        <div>
          <h1 className="text-2xl font-bold text-primary">Admin Settings</h1>
          <p className="text-secondary">Configure platform settings</p>
        </div>
      </div>

      <div className="space-y-6">
        {/* General Settings */}
        <div className="bg-card rounded-2xl border border-color p-6">
          <h2 className="text-lg font-semibold text-primary mb-4">General Settings</h2>
          <div className="space-y-4">
            <div>
              <label className="text-sm font-medium text-primary block mb-1">
                Site Name
              </label>
              <input
                type="text"
                value={settings.siteName}
                onChange={(e) => setSettings(prev => ({ ...prev, siteName: e.target.value }))}
                className="w-full px-4 py-2 bg-secondary text-primary border border-color rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent transition-all"
              />
            </div>
            <div>
              <label className="text-sm font-medium text-primary block mb-1">
                Site Description
              </label>
              <textarea
                value={settings.siteDescription}
                onChange={(e) => setSettings(prev => ({ ...prev, siteDescription: e.target.value }))}
                rows={2}
                className="w-full px-4 py-2 bg-secondary text-primary border border-color rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent transition-all"
              />
            </div>
          </div>
        </div>

        {/* User Settings */}
        <div className="bg-card rounded-2xl border border-color p-6">
          <h2 className="text-lg font-semibold text-primary mb-4">User Settings</h2>
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="font-medium text-primary">Allow Registration</p>
                <p className="text-sm text-secondary">Enable new user registration</p>
              </div>
              <label className="relative inline-flex items-center cursor-pointer">
                <input
                  type="checkbox"
                  checked={settings.registrationEnabled}
                  onChange={(e) => setSettings(prev => ({ ...prev, registrationEnabled: e.target.checked }))}
                  className="sr-only peer"
                />
                <div className="w-11 h-6 bg-gray-200 peer-focus:outline-none peer-focus:ring-4 peer-focus:ring-purple-500/20 rounded-full peer dark:bg-gray-700 peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all dark:border-gray-600 peer-checked:bg-purple-500" />
              </label>
            </div>
            <div>
              <label className="text-sm font-medium text-primary block mb-1">
                Default User Role
              </label>
              <select
                value={settings.defaultUserRole}
                onChange={(e) => setSettings(prev => ({ ...prev, defaultUserRole: e.target.value }))}
                className="w-full px-4 py-2 bg-secondary text-primary border border-color rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent transition-all"
              >
                <option value="USER">User</option>
                <option value="MODERATOR">Moderator</option>
              </select>
            </div>
          </div>
        </div>

        {/* Moderation Settings */}
        <div className="bg-card rounded-2xl border border-color p-6">
          <h2 className="text-lg font-semibold text-primary mb-4">Moderation</h2>
          <div>
            <label className="text-sm font-medium text-primary block mb-1">
              Moderation Mode
            </label>
            <select
              value={settings.moderationMode}
              onChange={(e) => setSettings(prev => ({ ...prev, moderationMode: e.target.value }))}
              className="w-full px-4 py-2 bg-secondary text-primary border border-color rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent transition-all"
            >
              <option value="auto">Auto-moderation</option>
              <option value="manual">Manual moderation</option>
              <option value="hybrid">Hybrid (auto + manual)</option>
            </select>
          </div>
        </div>

        {/* Upload Settings */}
        <div className="bg-card rounded-2xl border border-color p-6">
          <h2 className="text-lg font-semibold text-primary mb-4">Upload Settings</h2>
          <div className="space-y-4">
            <div>
              <label className="text-sm font-medium text-primary block mb-1">
                Max File Size (MB)
              </label>
              <input
                type="number"
                value={settings.maxUploadSize}
                onChange={(e) => setSettings(prev => ({ ...prev, maxUploadSize: parseInt(e.target.value) || 20 }))}
                className="w-full px-4 py-2 bg-secondary text-primary border border-color rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent transition-all"
              />
            </div>
          </div>
        </div>

        {/* Save Button */}
        <button
          onClick={handleSave}
          disabled={isLoading}
          className="w-full py-3 bg-gradient-to-r from-purple-500 to-purple-700 text-white font-medium rounded-xl hover:shadow-lg hover:shadow-purple-500/25 transition-all flex items-center justify-center gap-2 disabled:opacity-50 disabled:cursor-not-allowed"
        >
          {isLoading ? (
            <>
              <Loader2 className="w-4 h-4 animate-spin" />
              Saving...
            </>
          ) : (
            <>
              <Save className="w-4 h-4" />
              Save Settings
            </>
          )}
        </button>
      </div>
    </div>
  );
}
