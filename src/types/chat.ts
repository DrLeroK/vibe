export type ConversationType = 'DIRECT' | 'GROUP';
export type MessageType = 'TEXT' | 'IMAGE' | 'FILE' | 'SYSTEM';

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
}

export interface Message {
  id: string;
  content: string;
  mediaUrl?: string;
  messageType: MessageType;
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
