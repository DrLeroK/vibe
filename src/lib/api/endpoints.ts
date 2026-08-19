import apiClient from './client';
import {
  LoginRequest,
  RegisterRequest,
  AuthResponse,
  User,
  Post,
  CreatePostRequest,
  UpdatePostRequest,
  Comment,
  Conversation,
  Message,
  SendMessageRequest,
  CreateConversationRequest,
  ApiResponse,
  CreateReportRequest
} from '@/types';

// Auth APIs
export const authApi = {
  login: (data: LoginRequest) =>
    apiClient.post<AuthResponse>('/auth/login', data),
  register: (data: RegisterRequest) =>
    apiClient.post<AuthResponse>('/auth/register', data),
  getMe: () =>
    apiClient.get<User>('/auth/me'),
};

// User APIs
export const userApi = {
  getProfile: (idOrUsername: string) =>
    apiClient.get<User>(`/users/profile/${idOrUsername}`),
  updateProfile: (data: Partial<User>) =>
    apiClient.put<User>('/users/profile', data),
  searchUsers: (query: string, page = 1, limit = 10) =>
    apiClient.get<{ users: User[]; total: number; page: number; limit: number; totalPages: number }>(
      `/users/search?q=${query}&page=${page}&limit=${limit}`
    ),
  changePassword: (oldPassword: string, newPassword: string) =>
    apiClient.put('/users/change-password', { oldPassword, newPassword }),
};

// Follow APIs
export const followApi = {
  follow: (targetUserId: string) =>
    apiClient.post(`/follows/${targetUserId}`),
  unfollow: (targetUserId: string) =>
    apiClient.delete(`/follows/${targetUserId}`),
  acceptRequest: (requestingUserId: string) =>
    apiClient.put(`/follows/accept/${requestingUserId}`),
  rejectRequest: (requestingUserId: string) =>
    apiClient.delete(`/follows/reject/${requestingUserId}`),
  getFollowers: (userId: string) =>
    apiClient.get(`/follows/followers/${userId}`),
  getFollowing: (userId: string) =>
    apiClient.get(`/follows/following/${userId}`),
  getPendingRequests: () =>
    apiClient.get('/follows/pending/requests'),
};

// Post APIs
export const postApi = {
  create: (data: CreatePostRequest) =>
    apiClient.post<Post>('/posts', data),
  getFeed: (page = 1, limit = 10) =>
    apiClient.get<Post[]>(`/posts/feed?page=${page}&limit=${limit}`),
  getPostById: (id: string) =>
    apiClient.get<Post>(`/posts/${id}`),
  getUserPosts: (userId: string, page = 1, limit = 10) =>
    apiClient.get<Post[]>(`/posts/user/${userId}?page=${page}&limit=${limit}`),
  update: (id: string, data: UpdatePostRequest) =>
    apiClient.put<Post>(`/posts/${id}`, data),
  delete: (id: string) =>
    apiClient.delete(`/posts/${id}`),
};

// Comment APIs
export const commentApi = {
  create: (postId: string, content: string, parentId?: string) =>
    apiClient.post<Comment>(`/comments/post/${postId}`, { content, parentId }),
  getPostComments: (postId: string, page = 1, limit = 20) =>
    apiClient.get<Comment[]>(`/comments/post/${postId}?page=${page}&limit=${limit}`),
  delete: (id: string) =>
    apiClient.delete(`/comments/${id}`),
};

// Like APIs
export const likeApi = {
  togglePost: (postId: string) =>
    apiClient.post<{ liked: boolean }>(`/likes/post/${postId}`),
  toggleComment: (commentId: string) =>
    apiClient.post<{ liked: boolean }>(`/likes/comment/${commentId}`),
  getPostLikers: (postId: string) =>
    apiClient.get<User[]>(`/likes/post/${postId}`),
};

// Share APIs
export const shareApi = {
  share: (postId: string, caption?: string) =>
    apiClient.post(`/shares/post/${postId}`, { caption }),
  getUserShares: () =>
    apiClient.get('/shares/me'),
};

// Bookmark APIs
export const bookmarkApi = {
  toggle: (postId: string) =>
    apiClient.post<{ bookmarked: boolean }>(`/bookmarks/post/${postId}`),
  getBookmarks: () =>
    apiClient.get('/bookmarks'),
};

// Story APIs
export const storyApi = {
  create: (mediaUrl: string, caption?: string) =>
    apiClient.post('/stories', { mediaUrl, caption }),
  getActive: () =>
    apiClient.get('/stories/active'),
  view: (storyId: string) =>
    apiClient.post(`/stories/${storyId}/view`),
  delete: (id: string) =>
    apiClient.delete(`/stories/${id}`),
};

// Chat APIs
export const chatApi = {
  createConversation: (data: CreateConversationRequest) =>
    apiClient.post<Conversation>('/chat/conversations', data),
  getConversations: () =>
    apiClient.get<Conversation[]>('/chat/conversations'),
  getMessages: (conversationId: string, page = 1, limit = 30) =>
    apiClient.get<Message[]>(`/chat/conversations/${conversationId}/messages?page=${page}&limit=${limit}`),
  sendMessage: (conversationId: string, data: SendMessageRequest) =>
    apiClient.post<Message>(`/chat/conversations/${conversationId}/messages`, data),
  addMember: (conversationId: string, newUserId: string) =>
    apiClient.post(`/chat/conversations/${conversationId}/members`, { newUserId }),
  removeMember: (conversationId: string, targetUserId: string) =>
    apiClient.delete(`/chat/conversations/${conversationId}/members/${targetUserId}`),
};

// Notification APIs
export const notificationApi = {
  getNotifications: (page = 1, limit = 20) =>
    apiClient.get(`/notifications?page=${page}&limit=${limit}`),
  markAsRead: (id: string) =>
    apiClient.put(`/notifications/${id}/read`),
  markAllAsRead: () =>
    apiClient.put('/notifications/read-all'),
};

// Admin APIs
export const adminApi = {
  getStats: () =>
    apiClient.get('/admin/stats'),
  listUsers: (page = 1, limit = 20, search?: string) =>
    apiClient.get(`/admin/users?page=${page}&limit=${limit}${search ? `&q=${search}` : ''}`),
  toggleBan: (userId: string, isBanned: boolean) =>
    apiClient.put(`/admin/users/${userId}/ban`, { isBanned }),
  changeRole: (userId: string, role: string) =>
    apiClient.put(`/admin/users/${userId}/role`, { role }),
};




// Report APIs
export const reportApi = {
  create: (data: { targetId: string; type: 'post' | 'comment' | 'user'; reason: string; description?: string }) =>
    apiClient.post('/reports', data),
  getReports: (page = 1, limit = 20) =>
    apiClient.get<{ reports: any[]; total: number; page: number; limit: number; totalPages: number }>(`/reports?page=${page}&limit=${limit}`),
  resolve: (id: string) =>
    apiClient.put(`/reports/${id}/resolve`),
  dismiss: (id: string) =>
    apiClient.put(`/reports/${id}/dismiss`),
};

