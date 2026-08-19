export interface User {
  id: string;
  email: string;
  username: string;
  fullName: string;
  bio?: string;
  avatarUrl?: string;
  coverUrl?: string;
  role: 'USER' | 'MODERATOR' | 'ADMIN';
  isPrivate: boolean;
  isBanned: boolean;
  createdAt: string;
  lastSeenAt: string;
  _count?: {
    posts: number;
    followers: number;
    following: number;
  };
}

export interface LoginRequest {
  emailOrUsername: string;
  password: string;
}

export interface RegisterRequest {
  email: string;
  username: string;
  password: string;
  fullName: string;
}

export interface AuthResponse {
  user: User;
  token: string;
}

export type Visibility = 'PUBLIC' | 'FOLLOWERS' | 'PRIVATE';
export type MediaType = 'TEXT' | 'IMAGE' | 'VIDEO' | 'AUDIO';

export interface Post {
  id: string;
  content: string;
  mediaUrls: string[];
  mediaType: MediaType;
  visibility: Visibility;
  isPinned: boolean;
  createdAt: string;
  updatedAt: string;
  author: {
    id: string;
    username: string;
    fullName: string;
    avatarUrl?: string;
  };
  isLiked: boolean;
  isBookmarked: boolean;
  likeCount: number;
  commentCount: number;
  shareCount: number;
}

export interface CreatePostRequest {
  content?: string;
  mediaUrls?: string[];
  mediaType?: MediaType;
  visibility?: Visibility;
}

export interface UpdatePostRequest {
  content?: string;
  visibility?: Visibility;
  isPinned?: boolean;
}

export interface Comment {
  id: string;
  content: string;
  createdAt: string;
  author: {
    id: string;
    username: string;
    fullName: string;
    avatarUrl?: string;
  };
  likes: number;
  replies?: Comment[];
}

export type ConversationType = 'DIRECT' | 'GROUP';
export type MessageType = 'TEXT' | 'IMAGE' | 'FILE' | 'SYSTEM';
export type MessageStatus = 'SENT' | 'DELIVERED' | 'READ';

export interface ConversationMember {
  id: string;
  userId: string;
  role: 'MEMBER' | 'ADMIN';
  lastReadAt: string;
  user: {
    id: string;
    username: string;
    fullName: string;
    avatarUrl?: string;
  };
}

export interface Conversation {
  id: string;
  type: ConversationType;
  name?: string;
  groupAvatar?: string;
  createdById?: string;
  createdAt: string;
  updatedAt: string;
  members: ConversationMember[];
  lastMessage?: Message;
  lastReadAt?: string;
  unreadCount?: number;
}

export interface Message {
  id: string;
  content: string;
  mediaUrl?: string;
  messageType: MessageType;
  status: MessageStatus;
  createdAt: string;
  sender: {
    id: string;
    username: string;
    fullName: string;
    avatarUrl?: string;
  };
}

export interface SendMessageRequest {
  content: string;
  mediaUrl?: string;
}

export interface CreateConversationRequest {
  type: ConversationType;
  recipientId?: string;
  name?: string;
  memberIds?: string[];
}

export interface ApiResponse<T = any> {
  success: boolean;
  message: string;
  data: T;
  meta?: {
    page: number;
    limit: number;
    total: number;
    totalPages: number;
    unreadCount?: number;
  };
}

export interface Story {
  id: string;
  mediaUrl: string;
  caption?: string;
  expiresAt: string;
  createdAt: string;
  isViewed: boolean;
  viewCount: number;
  author: User;
}

export interface StoryGroup {
  author: User;
  stories: Story[];
  allViewed: boolean;
}

// Report Types - Updated to match backend
export interface Report {
  id: string;
  reporterId: string;
  targetId: string;
  type: 'post' | 'comment' | 'user';
  reason: string;
  description?: string;
  status: 'pending' | 'reviewed' | 'resolved' | 'dismissed';
  targetContent: string;
  targetAuthor: string;
  createdAt: string;
  updatedAt: string;
  // Optional fields from backend include
  reporter?: {
    id: string;
    username: string;
    fullName: string;
  };
  // For backward compatibility with sample data
  content?: string;
  author?: string;
  reportedBy?: string;
}

export interface CreateReportRequest {
  targetId: string;
  type: 'post' | 'comment' | 'user';
  reason: string;
  description?: string;
}

export interface ReportApiResponse {
  reports: Report[];
  total: number;
  page: number;
  limit: number;
  totalPages: number;
}





















// export interface User {
//   id: string;
//   email: string;
//   username: string;
//   fullName: string;
//   bio?: string;
//   avatarUrl?: string;
//   coverUrl?: string;
//   role: 'USER' | 'MODERATOR' | 'ADMIN';
//   isPrivate: boolean;
//   isBanned: boolean;
//   createdAt: string;
//   lastSeenAt: string;
//   _count?: {
//     posts: number;
//     followers: number;
//     following: number;
//   };
// }

// export interface LoginRequest {
//   emailOrUsername: string;
//   password: string;
// }

// export interface RegisterRequest {
//   email: string;
//   username: string;
//   password: string;
//   fullName: string;
// }

// export interface AuthResponse {
//   user: User;
//   token: string;
// }

// export type Visibility = 'PUBLIC' | 'FOLLOWERS' | 'PRIVATE';
// export type MediaType = 'TEXT' | 'IMAGE' | 'VIDEO' | 'AUDIO';

// export interface Post {
//   id: string;
//   content: string;
//   mediaUrls: string[];
//   mediaType: MediaType;
//   visibility: Visibility;
//   isPinned: boolean;
//   createdAt: string;
//   updatedAt: string;
//   author: {
//     id: string;
//     username: string;
//     fullName: string;
//     avatarUrl?: string;
//   };
//   isLiked: boolean;
//   isBookmarked: boolean;
//   likeCount: number;
//   commentCount: number;
//   shareCount: number;
// }

// export interface CreatePostRequest {
//   content?: string;
//   mediaUrls?: string[];
//   mediaType?: MediaType;
//   visibility?: Visibility;
// }

// export interface UpdatePostRequest {
//   content?: string;
//   visibility?: Visibility;
//   isPinned?: boolean;
// }

// export interface Comment {
//   id: string;
//   content: string;
//   createdAt: string;
//   author: {
//     id: string;
//     username: string;
//     fullName: string;
//     avatarUrl?: string;
//   };
//   likes: number;
//   replies?: Comment[];
// }

// export type ConversationType = 'DIRECT' | 'GROUP';
// export type MessageType = 'TEXT' | 'IMAGE' | 'FILE' | 'SYSTEM';
// export type MessageStatus = 'SENT' | 'DELIVERED' | 'READ';

// export interface ConversationMember {
//   id: string;
//   userId: string;
//   role: 'MEMBER' | 'ADMIN';
//   lastReadAt: string;
//   user: {
//     id: string;
//     username: string;
//     fullName: string;
//     avatarUrl?: string;
//   };
// }

// export interface Conversation {
//   id: string;
//   type: ConversationType;
//   name?: string;
//   groupAvatar?: string;
//   createdById?: string;
//   createdAt: string;
//   updatedAt: string;
//   members: ConversationMember[];
//   lastMessage?: Message;
//   lastReadAt?: string;
//   unreadCount?: number;
// }

// export interface Message {
//   id: string;
//   content: string;
//   mediaUrl?: string;
//   messageType: MessageType;
//   status: MessageStatus;
//   createdAt: string;
//   sender: {
//     id: string;
//     username: string;
//     fullName: string;
//     avatarUrl?: string;
//   };
// }

// export interface SendMessageRequest {
//   content: string;
//   mediaUrl?: string;
// }

// export interface CreateConversationRequest {
//   type: ConversationType;
//   recipientId?: string;
//   name?: string;
//   memberIds?: string[];
// }

// export interface ApiResponse<T = any> {
//   success: boolean;
//   message: string;
//   data: T;
//   meta?: {
//     page: number;
//     limit: number;
//     total: number;
//     totalPages: number;
//     unreadCount?: number;
//   };
// }

// export interface Story {
//   id: string;
//   mediaUrl: string;
//   caption?: string;
//   expiresAt: string;
//   createdAt: string;
//   isViewed: boolean;
//   viewCount: number;
//   author: User;
// }

// export interface StoryGroup {
//   author: User;
//   stories: Story[];
//   allViewed: boolean;
// }



// export interface Report {
//   id: string;
//   type: 'post' | 'comment' | 'user';
//   content: string;
//   author: string;
//   authorId: string;
//   reportedBy: string;
//   reason: string;
//   createdAt: string;
//   status: 'pending' | 'reviewed' | 'resolved';
// }

// export interface CreateReportRequest {
//   targetId: string;
//   type: 'post' | 'comment' | 'user';
//   reason: string;
//   description?: string;
// }