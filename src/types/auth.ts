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

export interface JwtPayload {
  userId: string;
  email: string;
  username: string;
  role: User['role'];
}
