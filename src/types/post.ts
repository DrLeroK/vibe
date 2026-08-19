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

export interface Share {
  id: string;
  caption?: string;
  createdAt: string;
  post: Post;
}
