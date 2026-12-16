import { useState, useEffect, useRef } from 'react';
import api from '../services/api';

interface User {
  id: number;
  name: string;
  email: string;
  role: string;
  profile_image?: string;
}

interface Message {
  id: number;
  message: string;
  sender_id: number;
  receiver_id: number;
  is_read: boolean;
  created_at: string;
  sender: User;
  receiver: User;
}

interface Conversation {
  user: User;
  latest_message: {
    id: number;
    message: string;
    created_at: string;
    is_read: boolean;
  };
  unread_count: number;
}

interface MessagingProps {
  isOpen: boolean;
  onClose: () => void;
}

export default function Messaging({ isOpen, onClose }: MessagingProps) {
  const [conversations, setConversations] = useState<Conversation[]>([]);
  const [selectedUser, setSelectedUser] = useState<User | null>(null);
  const [messages, setMessages] = useState<Message[]>([]);
  const [newMessage, setNewMessage] = useState('');
  const [loading, setLoading] = useState(false);
  const [showDirectory, setShowDirectory] = useState(false);
  const [directoryUsers, setDirectoryUsers] = useState<User[]>([]);
  const [currentUserRole, setCurrentUserRole] = useState<'student' | 'coach' | 'admin' | null>(null);
  const [currentUserId, setCurrentUserId] = useState<number | null>(null);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (isOpen) {
      loadConversations();
      loadCurrentUserRole();
    }
  }, [isOpen]);

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  const loadConversations = async () => {
    try {
      const response = await api.get('/messages/conversations');
      setConversations(response.data);
    } catch (error) {
      console.error('Error loading conversations:', error);
    }
  };

  const loadCurrentUserRole = async () => {
    try {
      const res = await api.get('/me');
      const me = res.data?.user || res.data;
      setCurrentUserRole(me?.role || null);
      setCurrentUserId(me?.id ?? null);
    } catch (error) {
      console.error('Error loading user role:', error);
    }
  };

  const loadMessages = async (userId: number) => {
    try {
      setLoading(true);
      const response = await api.get(`/messages/${userId}`);
      setMessages(response.data.messages);
      setSelectedUser(response.data.other_user);
      await loadConversations(); // Refresh conversations to update unread counts
    } catch (error) {
      console.error('Error loading messages:', error);
    } finally {
      setLoading(false);
    }
  };

  const loadDirectory = async () => {
    try {
      if (currentUserRole === 'student') {
        const response = await api.get('/coaches');
        setDirectoryUsers(response.data);
      } else if (currentUserRole === 'coach') {
        // Load both students and coaches for coaches directory
        const [studentsRes, coachesRes] = await Promise.all([
          api.get('/students'),
          api.get('/coaches')
        ]);
        const combined = [...studentsRes.data, ...coachesRes.data];
        // Exclude self if present
        const filtered = currentUserId ? combined.filter((u: User) => u.id !== currentUserId) : combined;
        setDirectoryUsers(filtered);
      } else {
        setDirectoryUsers([]);
      }
    } catch (error) {
      console.error('Error loading directory:', error);
    }
  };

  const sendMessage = async () => {
    if (!newMessage.trim() || !selectedUser) return;

    try {
      const response = await api.post('/messages', {
        receiver_id: selectedUser.id,
        message: newMessage.trim()
      });
      
      setMessages(prev => [...prev, response.data.data]);
      setNewMessage('');
      await loadConversations(); // Refresh conversations
    } catch (error) {
      console.error('Error sending message:', error);
    }
  };

  const startNewConversation = async (otherUser: User) => {
    setSelectedUser(otherUser);
    setMessages([]);
    setShowDirectory(false);
  };

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      sendMessage();
    }
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
      <div className="bg-white dark:bg-dark-800 rounded-lg shadow-2xl w-full max-w-4xl h-[600px] flex">
        {/* Conversations Sidebar */}
        <div className="w-1/3 border-r border-gray-300 dark:border-dark-600 flex flex-col">
          {/* Header */}
          <div className="p-4 border-b border-gray-300 dark:border-dark-600">
            <div className="flex justify-between items-center">
              <h2 className="text-lg font-bold text-gray-900 dark:text-white">Messages</h2>
              <div className="flex gap-2">
                <button
                  onClick={async () => {
                    const next = !showDirectory;
                    setShowDirectory(next);
                    if (next) {
                      if (!currentUserRole) {
                        await loadCurrentUserRole();
                      }
                      await loadDirectory();
                    }
                  }}
                  className="px-3 py-1 bg-primary-500 text-white rounded-lg text-sm hover:bg-primary-600 transition-colors"
                >
                  New Chat
                </button>
                <button
                  onClick={onClose}
                  className="text-gray-500 hover:text-gray-700 dark:text-gray-400 dark:hover:text-gray-200"
                >
                  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                  </svg>
                </button>
              </div>
            </div>
          </div>

          {/* Directory List (Coaches for students, Students for coaches) */}
          {showDirectory && (
            <div className="p-4 border-b border-gray-300 dark:border-dark-600">
              <h3 className="text-sm font-semibold text-gray-700 dark:text-gray-300 mb-2">
                {currentUserRole === 'coach' ? 'Select a Student or Coach:' : 'Select a Coach:'}
              </h3>
              <div className="space-y-2 max-h-32 overflow-y-auto">
                {directoryUsers.map((u) => (
                  <button
                    key={u.id}
                    onClick={() => startNewConversation(u)}
                    className="w-full text-left p-2 hover:bg-gray-100 dark:hover:bg-dark-700 rounded-lg transition-colors"
                  >
                    <div className="flex items-center gap-2">
                      <div className="w-8 h-8 bg-primary-500 rounded-full flex items-center justify-center text-white text-sm font-bold">
                        {u.name.charAt(0).toUpperCase()}
                      </div>
                      <div>
                        <p className="text-sm font-medium text-gray-900 dark:text-white">{u.name}</p>
                        <p className="text-xs text-gray-500 dark:text-gray-400">{u.role === 'coach' ? 'Coach' : 'Student'}</p>
                      </div>
                    </div>
                  </button>
                ))}
              </div>
            </div>
          )}

          {/* Conversations List */}
          <div className="flex-1 overflow-y-auto">
            {conversations.length === 0 ? (
              <div className="p-4 text-center text-gray-500 dark:text-gray-400">
                <p>No conversations yet</p>
                <p className="text-sm">Start a new chat!</p>
              </div>
            ) : (
              <div className="space-y-1">
                {conversations.map((conversation) => (
                  <button
                    key={conversation.user.id}
                    onClick={() => loadMessages(conversation.user.id)}
                    className={`w-full text-left p-3 hover:bg-gray-100 dark:hover:bg-dark-700 transition-colors ${
                      selectedUser?.id === conversation.user.id ? 'bg-primary-50 dark:bg-primary-900/20' : ''
                    }`}
                  >
                    <div className="flex items-center gap-3">
                      <div className="relative">
                        <div className="w-10 h-10 bg-primary-500 rounded-full flex items-center justify-center text-white font-bold">
                          {conversation.user.name.charAt(0).toUpperCase()}
                        </div>
                        {conversation.unread_count > 0 && (
                          <div className="absolute -top-1 -right-1 w-5 h-5 bg-red-500 rounded-full flex items-center justify-center">
                            <span className="text-xs text-white font-bold">{conversation.unread_count}</span>
                          </div>
                        )}
                      </div>
                      <div className="flex-1 min-w-0">
                        <div className="flex justify-between items-start">
                          <p className="text-sm font-medium text-gray-900 dark:text-white truncate">
                            {conversation.user.name}
                          </p>
                          <p className="text-xs text-gray-500 dark:text-gray-400">
                            {new Date(conversation.latest_message.created_at).toLocaleDateString()}
                          </p>
                        </div>
                        <p className="text-xs text-gray-500 dark:text-gray-400 truncate">
                          {conversation.latest_message.message}
                        </p>
                      </div>
                    </div>
                  </button>
                ))}
              </div>
            )}
          </div>
        </div>

        {/* Chat Area */}
        <div className="flex-1 flex flex-col">
          {selectedUser ? (
            <>
              {/* Chat Header */}
              <div className="p-4 border-b border-gray-300 dark:border-dark-600">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 bg-primary-500 rounded-full flex items-center justify-center text-white font-bold">
                    {selectedUser.name.charAt(0).toUpperCase()}
                  </div>
                  <div>
                    <h3 className="font-semibold text-gray-900 dark:text-white">{selectedUser.name}</h3>
                    <p className="text-sm text-gray-500 dark:text-gray-400 capitalize">{selectedUser.role}</p>
                  </div>
                </div>
              </div>

              {/* Messages */}
              <div className="flex-1 overflow-y-auto p-4 space-y-4">
                {loading ? (
                  <div className="flex justify-center items-center h-full">
                    <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-primary-500"></div>
                  </div>
                ) : (
                  <>
                    {messages.map((message) => (
                      <div
                        key={message.id}
                        className={`flex ${message.sender_id === selectedUser.id ? 'justify-start' : 'justify-end'}`}
                      >
                        <div
                          className={`max-w-[70%] p-3 rounded-lg ${
                            message.sender_id === selectedUser.id
                              ? 'bg-gray-100 dark:bg-dark-700 text-gray-900 dark:text-white'
                              : 'bg-primary-500 text-white'
                          }`}
                        >
                          <p className="text-sm">{message.message}</p>
                          <p className="text-xs mt-1 opacity-70">
                            {new Date(message.created_at).toLocaleTimeString()}
                          </p>
                        </div>
                      </div>
                    ))}
                    <div ref={messagesEndRef} />
                  </>
                )}
              </div>

              {/* Message Input */}
              <div className="p-4 border-t border-gray-300 dark:border-dark-600">
                <div className="flex gap-2">
                  <input
                    type="text"
                    value={newMessage}
                    onChange={(e) => setNewMessage(e.target.value)}
                    onKeyPress={handleKeyPress}
                    placeholder="Type your message..."
                    className="flex-1 p-2 border border-gray-300 dark:border-dark-600 rounded-lg bg-white dark:bg-dark-700 text-gray-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-primary-500"
                  />
                  <button
                    onClick={sendMessage}
                    disabled={!newMessage.trim()}
                    className="px-4 py-2 bg-primary-500 text-white rounded-lg hover:bg-primary-600 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
                  >
                    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 19l9 2-9-18-9 18 9-2zm0 0v-8" />
                    </svg>
                  </button>
                </div>
              </div>
            </>
          ) : (
            <div className="flex-1 flex items-center justify-center">
              <div className="text-center text-gray-500 dark:text-gray-400">
                <svg className="w-16 h-16 mx-auto mb-4 text-gray-300 dark:text-gray-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z" />
                </svg>
                <h3 className="text-lg font-semibold mb-2">Start a Conversation</h3>
                <p>Select a coach from the sidebar to start messaging</p>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
