'use client';

import { useState, useEffect, useRef } from 'react';
import { useAuth } from '@/hooks/useAuth';
import { chatApi, userApi } from '@/lib/api/endpoints';
import { Conversation, Message, User } from '@/types';
import { 
  Search, 
  Send, 
  Image as ImageIcon, 
  Paperclip,
  Phone,
  Video,
  MoreHorizontal,
  ArrowLeft,
  Users,
  MessageCircle,
  UserPlus,
  X,
  Loader2,
  Check
} from 'lucide-react';
import toast from 'react-hot-toast';
import Link from 'next/link';

export default function ChatPage() {
  const { user } = useAuth();
  const [conversations, setConversations] = useState<Conversation[]>([]);
  const [selectedConversation, setSelectedConversation] = useState<Conversation | null>(null);
  const [messages, setMessages] = useState<Message[]>([]);
  const [messageInput, setMessageInput] = useState('');
  const [isLoading, setIsLoading] = useState(true);
  const [isLoadingMessages, setIsLoadingMessages] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [showNewChat, setShowNewChat] = useState(false);
  const [searchTerm, setSearchTerm] = useState('');
  const [searchResults, setSearchResults] = useState<User[]>([]);
  const [isSearching, setIsSearching] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);
  const [unreadCounts, setUnreadCounts] = useState<Record<string, number>>({});

  useEffect(() => {
    loadConversations();
  }, []);

  useEffect(() => {
    if (messagesEndRef.current) {
      messagesEndRef.current.scrollIntoView({ behavior: 'smooth' });
    }
  }, [messages]);

  const loadConversations = async () => {
    try {
      const response = await chatApi.getConversations();
      const convs = response.data || [];
      setConversations(convs);
      
      const counts: Record<string, number> = {};
      convs.forEach((conv: Conversation) => {
        if (conv.lastReadAt && conv.lastMessage) {
          const lastRead = new Date(conv.lastReadAt);
          const lastMsgTime = new Date(conv.lastMessage.createdAt);
          if (lastMsgTime > lastRead && conv.lastMessage.sender.id !== user?.id) {
            counts[conv.id] = 1;
          }
        }
      });
      setUnreadCounts(counts);
    } catch (error: any) {
      toast.error(error.message || 'Failed to load conversations');
    } finally {
      setIsLoading(false);
    }
  };

  const loadMessages = async (conversationId: string) => {
    setIsLoadingMessages(true);
    try {
      const response = await chatApi.getMessages(conversationId);
      setMessages(response.data || []);
      setUnreadCounts(prev => ({ ...prev, [conversationId]: 0 }));
    } catch (error: any) {
      toast.error(error.message || 'Failed to load messages');
    } finally {
      setIsLoadingMessages(false);
    }
  };

  const sendMessage = async () => {
    if (!messageInput.trim() || !selectedConversation) return;

    const tempId = 'temp-' + Date.now();
    const tempMessage: Message = {
      id: tempId,
      content: messageInput,
      messageType: 'TEXT',
      status: 'SENT',
      createdAt: new Date().toISOString(),
      sender: {
        id: user?.id || '',
        username: user?.username || '',
        fullName: user?.fullName || '',
        avatarUrl: user?.avatarUrl,
      },
    };

    setMessages(prev => [...prev, tempMessage]);
    setMessageInput('');

    try {
      const response = await chatApi.sendMessage(selectedConversation.id, {
        content: tempMessage.content,
      });
      
      setMessages(prev => prev.map(msg => 
        msg.id === tempId ? { ...response.data, status: 'SENT' } : msg
      ));
      
      loadConversations();
    } catch (error: any) {
      setMessages(prev => prev.filter(msg => msg.id !== tempId));
      toast.error(error.message || 'Failed to send message');
    }
  };

  const handleSearchUser = async (query: string) => {
    setSearchTerm(query);
    if (!query.trim() || query.length < 2) {
      setSearchResults([]);
      return;
    }

    setIsSearching(true);
    try {
      const response = await userApi.searchUsers(query);
      let users: User[] = [];
      if (response.data && Array.isArray(response.data)) {
        users = response.data;
      } else if (response.data && response.data.users && Array.isArray(response.data.users)) {
        users = response.data.users;
      }
      const filtered = users.filter((u: User) => u.id !== user?.id);
      setSearchResults(filtered);
    } catch (error: any) {
      console.error('Search error:', error);
      toast.error(error.message || 'Failed to search users');
    } finally {
      setIsSearching(false);
    }
  };

  const startConversation = async (targetUser: User) => {
    try {
      const response = await chatApi.createConversation({
        type: 'DIRECT',
        recipientId: targetUser.id
      });
      setConversations(prev => [response.data, ...prev]);
      setSelectedConversation(response.data);
      await loadMessages(response.data.id);
      setShowNewChat(false);
      setSearchTerm('');
      setSearchResults([]);
      toast.success(`Conversation with ${targetUser.fullName} started!`);
    } catch (error: any) {
      toast.error(error.message || 'Failed to start conversation');
    }
  };

  const getConversationName = (conversation: Conversation) => {
    if (conversation.type === 'GROUP') {
      return conversation.name || 'Group Chat';
    }
    const otherMember = conversation.members?.find(m => m.userId !== user?.id);
    return otherMember?.user?.fullName || 'Unknown User';
  };

  const getConversationAvatar = (conversation: Conversation) => {
    if (conversation.type === 'GROUP') {
      return conversation.groupAvatar || null;
    }
    const otherMember = conversation.members?.find(m => m.userId !== user?.id);
    return otherMember?.user?.avatarUrl || null;
  };

  const getLastMessageText = (conv: Conversation) => {
    if (conv.lastMessage) {
      const isOwn = conv.lastMessage.sender.id === user?.id;
      const sender = isOwn ? 'You: ' : '';
      return `${sender}${conv.lastMessage.content}`;
    }
    return 'No messages yet';
  };

  const getUnreadCount = (convId: string) => {
    return unreadCounts[convId] || 0;
  };

  const filteredConversations = conversations.filter(conv => {
    const name = getConversationName(conv).toLowerCase();
    return name.includes(searchQuery.toLowerCase());
  });

  // Group messages by date
  const groupMessagesByDate = (msgs: Message[]) => {
    const groups: { [key: string]: Message[] } = {};
    msgs.forEach(msg => {
      const date = new Date(msg.createdAt).toLocaleDateString();
      if (!groups[date]) {
        groups[date] = [];
      }
      groups[date].push(msg);
    });
    return groups;
  };

  const getDateLabel = (dateStr: string) => {
    const today = new Date().toLocaleDateString();
    const yesterday = new Date(Date.now() - 86400000).toLocaleDateString();
    if (dateStr === today) return 'Today';
    if (dateStr === yesterday) return 'Yesterday';
    return dateStr;
  };

  // Check if we're on mobile (for displaying empty state)
  const [isMobile, setIsMobile] = useState(false);
  useEffect(() => {
    const checkMobile = () => {
      setIsMobile(window.innerWidth < 768);
    };
    checkMobile();
    window.addEventListener('resize', checkMobile);
    return () => window.removeEventListener('resize', checkMobile);
  }, []);

  if (isLoading) {
    return (
      <div className="flex h-[calc(100vh-6rem)] max-w-7xl mx-auto px-4 py-4 items-center justify-center">
        <Loader2 className="w-8 h-8 animate-spin text-purple-500" />
      </div>
    );
  }

  return (
    <div className="h-[calc(100vh-6rem)] max-w-7xl mx-auto px-4 py-4">
      <div className="flex h-full gap-4">
        {/* Conversations List - Always visible on mobile */}
        <div className={`w-full ${selectedConversation ? 'hidden md:flex' : 'flex'} md:w-1/3 bg-card rounded-2xl border border-color overflow-hidden flex-col`}>
          <div className="p-4 border-b border-color bg-secondary/30">
            <div className="flex items-center justify-between mb-3">
              <h2 className="text-lg font-semibold text-primary">Messages</h2>
              <button
                onClick={() => setShowNewChat(true)}
                className="p-2 rounded-lg bg-gradient-to-r from-purple-500 to-purple-700 text-white hover:shadow-lg hover:shadow-purple-500/25 transition-all"
              >
                <UserPlus className="w-4 h-4" />
              </button>
            </div>
            <div className="relative">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-secondary" />
              <input
                type="text"
                placeholder="Search conversations..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full pl-10 pr-4 py-2 bg-secondary text-primary border border-color rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent transition-all text-sm"
              />
            </div>
          </div>

          <div className="flex-1 overflow-y-auto">
            {filteredConversations.length === 0 ? (
              <div className="text-center py-8 text-secondary">
                <MessageCircle className="w-8 h-8 mx-auto mb-2 opacity-30" />
                <p className="text-sm">No conversations yet</p>
                <p className="text-xs mt-1">Start by messaging someone</p>
              </div>
            ) : (
              filteredConversations.map((conv) => {
                const unread = getUnreadCount(conv.id);
                const isSelected = selectedConversation?.id === conv.id;
                
                return (
                  <button
                    key={conv.id}
                    onClick={() => {
                      setSelectedConversation(conv);
                      loadMessages(conv.id);
                    }}
                    className={`w-full p-4 flex items-center gap-3 hover:bg-secondary transition-colors border-b border-color ${
                      isSelected ? 'bg-purple-500/5' : ''
                    } ${unread > 0 ? 'border-l-4 border-l-purple-500' : ''}`}
                  >
                    {getConversationAvatar(conv) ? (
                      <img
                        src={getConversationAvatar(conv)!}
                        alt={getConversationName(conv)}
                        className="w-12 h-12 rounded-full object-cover"
                      />
                    ) : (
                      <div className="w-12 h-12 rounded-full bg-gradient-to-br from-purple-500 to-purple-700 flex items-center justify-center text-white font-semibold text-lg">
                        {getConversationName(conv).charAt(0)}
                      </div>
                    )}
                    <div className="flex-1 min-w-0 text-left">
                      <div className="flex items-center justify-between">
                        <p className="font-semibold text-primary text-sm truncate">
                          {getConversationName(conv)}
                        </p>
                        {conv.type === 'GROUP' && (
                          <Users className="w-3 h-3 text-secondary flex-shrink-0" />
                        )}
                      </div>
                      <div className="flex items-center justify-between mt-0.5">
                        <p className="text-xs text-secondary truncate flex-1">
                          {getLastMessageText(conv)}
                        </p>
                        {unread > 0 && (
                          <span className="ml-2 px-1.5 py-0.5 bg-purple-500 text-white text-[10px] font-bold rounded-full flex-shrink-0">
                            {unread}
                          </span>
                        )}
                      </div>
                    </div>
                  </button>
                );
              })
            )}
          </div>
        </div>

        {/* Chat Area */}
        {selectedConversation ? (
          <div className={`flex-1 ${selectedConversation ? 'flex' : 'hidden'} md:flex bg-card rounded-2xl border border-color overflow-hidden flex-col`}>
            {/* Chat Header */}
            <div className="p-4 border-b border-color flex items-center justify-between bg-gradient-to-r from-purple-500/5 to-purple-600/5">
              <div className="flex items-center gap-3">
                <button
                  onClick={() => setSelectedConversation(null)}
                  className="md:hidden p-1.5 rounded-lg hover:bg-secondary transition-colors"
                >
                  <ArrowLeft className="w-5 h-5" />
                </button>
                {getConversationAvatar(selectedConversation) ? (
                  <img
                    src={getConversationAvatar(selectedConversation)!}
                    alt={getConversationName(selectedConversation)}
                    className="w-10 h-10 rounded-full object-cover border-2 border-purple-500/20"
                  />
                ) : (
                  <div className="w-10 h-10 rounded-full bg-gradient-to-br from-purple-500 to-purple-700 flex items-center justify-center text-white font-semibold text-sm">
                    {getConversationName(selectedConversation).charAt(0)}
                  </div>
                )}
                <div>
                  <p className="font-semibold text-primary">
                    {getConversationName(selectedConversation)}
                  </p>
                  <p className="text-xs text-secondary">
                    {selectedConversation.type === 'GROUP' 
                      ? `${selectedConversation.members?.length || 0} members`
                      : 'Online'}
                  </p>
                </div>
              </div>
              <div className="flex items-center gap-1">
                <button className="p-2 rounded-lg hover:bg-secondary transition-colors">
                  <Phone className="w-4 h-4 text-secondary" />
                </button>
                <button className="p-2 rounded-lg hover:bg-secondary transition-colors">
                  <Video className="w-4 h-4 text-secondary" />
                </button>
                <button className="p-2 rounded-lg hover:bg-secondary transition-colors">
                  <MoreHorizontal className="w-4 h-4 text-secondary" />
                </button>
              </div>
            </div>

            {/* Messages */}
            <div className="flex-1 overflow-y-auto p-4 space-y-4 bg-secondary/10">
              {isLoadingMessages ? (
                <div className="text-center text-secondary py-8">
                  <Loader2 className="w-6 h-6 animate-spin mx-auto text-purple-500" />
                  <p className="mt-2 text-sm">Loading messages...</p>
                </div>
              ) : messages.length === 0 ? (
                <div className="text-center py-8 text-secondary">
                  <MessageCircle className="w-12 h-12 mx-auto mb-3 opacity-30" />
                  <p className="font-medium text-primary">No messages yet</p>
                  <p className="text-sm mt-1">Say hello to start the conversation!</p>
                </div>
              ) : (
                Object.entries(groupMessagesByDate(messages)).map(([date, msgs]) => (
                  <div key={date}>
                    <div className="flex justify-center my-4">
                      <span className="px-4 py-1 bg-secondary/80 text-secondary text-xs rounded-full">
                        {getDateLabel(date)}
                      </span>
                    </div>
                    {msgs.map((msg) => {
                      const isOwn = msg.sender?.id === user?.id;
                      const showAvatar = !isOwn && msg.sender?.avatarUrl;
                      
                      return (
                        <div key={msg.id} className={`flex ${isOwn ? 'justify-end' : 'justify-start'} mb-2`}>
                          <div className={`max-w-[70%] ${!isOwn ? 'flex items-end gap-2' : ''}`}>
                            {!isOwn && showAvatar && (
                              <img
                                src={msg.sender.avatarUrl}
                                alt={msg.sender.fullName}
                                className="w-8 h-8 rounded-full object-cover flex-shrink-0"
                              />
                            )}
                            {!isOwn && !showAvatar && (
                              <div className="w-8 h-8 rounded-full bg-gradient-to-br from-purple-500 to-purple-700 flex items-center justify-center text-white text-xs font-semibold flex-shrink-0">
                                {msg.sender?.fullName?.charAt(0) || 'U'}
                              </div>
                            )}
                            <div>
                              <div
                                className={`px-4 py-2.5 rounded-2xl ${
                                  isOwn
                                    ? 'bg-purple-500 text-white rounded-br-none'
                                    : 'bg-white dark:bg-gray-800 text-primary border border-gray-200 dark:border-gray-700 rounded-bl-none shadow-sm'
                                }`}
                              >
                                <p className="text-sm whitespace-pre-wrap break-words">{msg.content}</p>
                              </div>
                              <div className={`flex items-center gap-1 mt-1 ${
                                isOwn ? 'justify-end' : 'justify-start'
                              }`}>
                                <span className={`text-[10px] ${
                                  isOwn ? 'text-gray-400' : 'text-secondary'
                                }`}>
                                  {new Date(msg.createdAt).toLocaleTimeString([], { 
                                    hour: '2-digit', 
                                    minute: '2-digit' 
                                  })}
                                </span>
                                {isOwn && (
                                  <span className="ml-0.5">
                                    <Check className="w-3.5 h-3.5 text-gray-400" />
                                  </span>
                                )}
                              </div>
                            </div>
                          </div>
                        </div>
                      );
                    })}
                  </div>
                ))
              )}
              <div ref={messagesEndRef} />
            </div>

            {/* Message Input */}
            <div className="p-4 border-t border-color bg-card">
              <div className="flex items-center gap-2">
                <button className="p-2 rounded-full hover:bg-secondary transition-colors">
                  <Paperclip className="w-5 h-5 text-secondary" />
                </button>
                <button className="p-2 rounded-full hover:bg-secondary transition-colors">
                  <ImageIcon className="w-5 h-5 text-secondary" />
                </button>
                <input
                  type="text"
                  value={messageInput}
                  onChange={(e) => setMessageInput(e.target.value)}
                  placeholder="Type a message..."
                  className="flex-1 px-4 py-2.5 bg-secondary text-primary border border-color rounded-full focus:ring-2 focus:ring-purple-500 focus:border-transparent transition-all"
                  onKeyDown={(e) => {
                    if (e.key === 'Enter' && !e.shiftKey) {
                      e.preventDefault();
                      sendMessage();
                    }
                  }}
                />
                <button
                  onClick={sendMessage}
                  disabled={!messageInput.trim()}
                  className="p-2.5 bg-gradient-to-r from-purple-500 to-purple-700 text-white rounded-full hover:shadow-lg hover:shadow-purple-500/25 transition-all disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  <Send className="w-5 h-5" />
                </button>
              </div>
            </div>
          </div>
        ) : (
          // Empty state - hidden on mobile, shown on desktop
          <div className="hidden md:flex flex-1 bg-card rounded-2xl border border-color items-center justify-center text-center p-8">
            <div>
              <MessageCircle className="w-16 h-16 mx-auto mb-4 text-secondary opacity-20" />
              <h3 className="text-xl font-semibold text-primary">Your Messages</h3>
              <p className="text-secondary mt-2 max-w-sm">
                Select a conversation to start chatting, or find someone to message.
              </p>
              <button
                onClick={() => setShowNewChat(true)}
                className="mt-4 px-6 py-2 bg-gradient-to-r from-purple-500 to-purple-700 text-white font-medium rounded-lg hover:shadow-lg hover:shadow-purple-500/25 transition-all flex items-center gap-2 mx-auto"
              >
                <UserPlus className="w-4 h-4" />
                New Message
              </button>
            </div>
          </div>
        )}
      </div>

      {/* New Chat Modal */}
      {showNewChat && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50 backdrop-blur-sm">
          <div className="bg-card rounded-2xl border border-color w-full max-w-md p-6 max-h-[80vh] flex flex-col animate-slide-up">
            <div className="flex items-center justify-between mb-4 flex-shrink-0">
              <h2 className="text-xl font-bold text-primary">New Conversation</h2>
              <button
                onClick={() => {
                  setShowNewChat(false);
                  setSearchTerm('');
                  setSearchResults([]);
                }}
                className="p-1 rounded-lg hover:bg-secondary transition-colors"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="relative mb-4 flex-shrink-0">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-secondary" />
              <input
                type="text"
                placeholder="Search for users..."
                value={searchTerm}
                onChange={(e) => handleSearchUser(e.target.value)}
                className="w-full pl-10 pr-4 py-2 bg-secondary text-primary border border-color rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent transition-all"
                autoFocus
              />
            </div>

            <div className="flex-1 overflow-y-auto">
              {isSearching ? (
                <div className="text-center py-8 text-secondary">
                  <Loader2 className="w-6 h-6 animate-spin mx-auto text-purple-500" />
                  <p className="mt-2 text-sm">Searching...</p>
                </div>
              ) : searchResults.length === 0 && searchTerm.length >= 2 ? (
                <div className="text-center py-8 text-secondary">
                  <p>No users found</p>
                  <p className="text-xs mt-1">Try a different search term</p>
                </div>
              ) : searchResults.length > 0 ? (
                <div className="space-y-2">
                  {searchResults.map((result) => (
                    <button
                      key={result.id}
                      onClick={() => startConversation(result)}
                      className="w-full flex items-center gap-3 p-3 rounded-lg hover:bg-secondary transition-colors"
                    >
                      {result.avatarUrl ? (
                        <img
                          src={result.avatarUrl}
                          alt={result.fullName}
                          className="w-10 h-10 rounded-full object-cover"
                        />
                      ) : (
                        <div className="w-10 h-10 rounded-full bg-gradient-to-br from-purple-500 to-purple-700 flex items-center justify-center text-white font-semibold text-sm">
                          {result.fullName?.charAt(0) || 'U'}
                        </div>
                      )}
                      <div className="flex-1 text-left">
                        <p className="font-semibold text-primary text-sm">{result.fullName}</p>
                        <p className="text-xs text-secondary">@{result.username}</p>
                      </div>
                    </button>
                  ))}
                </div>
              ) : searchTerm.length < 2 ? (
                <div className="text-center py-8 text-secondary">
                  <p className="text-sm">Type at least 2 characters to search</p>
                </div>
              ) : null}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
