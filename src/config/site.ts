export const siteConfig = {
  name: 'Vibe',
  description: 'Connect, Share & Vibe Together',
  url: process.env.NEXT_PUBLIC_APP_URL || 'http://localhost:3000',
  apiUrl: process.env.NEXT_PUBLIC_API_URL || 'http://localhost:5000/api/v1',
  socketUrl: process.env.NEXT_PUBLIC_SOCKET_URL || 'http://localhost:5000',
  features: {
    chat: process.env.NEXT_PUBLIC_ENABLE_CHAT === 'true',
    stories: process.env.NEXT_PUBLIC_ENABLE_STORIES === 'true',
  },
};

export const routes = {
  auth: {
    login: '/login',
    register: '/register',
    logout: '/logout',
  },
  dashboard: {
    user: '/user',
    moderator: '/moderator',
    admin: '/admin',
  },
  user: {
    feed: '/user/feed',
    profile: '/user/profile',
    settings: '/user/settings',
    chat: '/user/chat',
    notifications: '/user/notifications',
    explore: '/user/explore',
  },
  moderator: {
    reports: '/moderator/reports',
    pending: '/moderator/pending',
  },
  admin: {
    analytics: '/admin/analytics',
    users: '/admin/users',
    moderation: '/admin/moderation',
  },
} as const;
