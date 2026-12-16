import { useState, useEffect, useRef } from 'react';

interface Message {
  id: string;
  text: string;
  sender: 'user' | 'support';
  timestamp: Date;
  senderName: string;
}

interface LiveChatProps {
  isOpen: boolean;
  onClose: () => void;
}

export default function LiveChat({ isOpen, onClose }: LiveChatProps) {
  const [messages, setMessages] = useState<Message[]>(() => {
    // Load chat history from localStorage
    const savedMessages = localStorage.getItem('raveclub-chat-history');
    if (savedMessages) {
      try {
        const parsed = JSON.parse(savedMessages);
        return parsed.map((msg: any) => ({
          ...msg,
          timestamp: new Date(msg.timestamp)
        }));
      } catch (error) {
        console.error('Error loading chat history:', error);
      }
    }
    
    // Default welcome message
    return [
      {
        id: '1',
        text: 'Welcome to RaveClub Academy! 🎧 How can I help you today?',
        sender: 'support',
        timestamp: new Date(),
        senderName: 'Support Team'
      }
    ];
  });
  const [newMessage, setNewMessage] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  // Save chat history to localStorage whenever messages change
  useEffect(() => {
    if (messages.length > 1) { // Don't save just the welcome message
      localStorage.setItem('raveclub-chat-history', JSON.stringify(messages));
    }
  }, [messages]);

  const playNotificationSound = () => {
    // Create a simple notification sound using Web Audio API
    const audioContext = new (window.AudioContext || (window as any).webkitAudioContext)();
    const oscillator = audioContext.createOscillator();
    const gainNode = audioContext.createGain();
    
    oscillator.connect(gainNode);
    gainNode.connect(audioContext.destination);
    
    oscillator.frequency.setValueAtTime(800, audioContext.currentTime);
    oscillator.frequency.setValueAtTime(600, audioContext.currentTime + 0.1);
    
    gainNode.gain.setValueAtTime(0.3, audioContext.currentTime);
    gainNode.gain.exponentialRampToValueAtTime(0.01, audioContext.currentTime + 0.2);
    
    oscillator.start(audioContext.currentTime);
    oscillator.stop(audioContext.currentTime + 0.2);
  };

  const handleSendMessage = () => {
    if (newMessage.trim()) {
      const userMessage: Message = {
        id: Date.now().toString(),
        text: newMessage,
        sender: 'user',
        timestamp: new Date(),
        senderName: 'You'
      };

      setMessages(prev => [...prev, userMessage]);
      setNewMessage('');
      setIsTyping(true);

      // Simulate support response
      setTimeout(() => {
        const supportMessage: Message = {
          id: (Date.now() + 1).toString(),
          text: getSupportResponse(newMessage),
          sender: 'support',
          timestamp: new Date(),
          senderName: 'Support Team'
        };
        setMessages(prev => [...prev, supportMessage]);
        setIsTyping(false);
        
        // Play notification sound for support response
        playNotificationSound();
      }, 1500);
    }
  };

  const getSupportResponse = (userMessage: string): string => {
    const message = userMessage.toLowerCase();
    
    if (message.includes('course') || message.includes('learn') || message.includes('dj')) {
      return 'Great question! We offer courses in EDM, House, Techno, Hip-Hop, Trap, and more. You can browse all available courses on our Courses page. Would you like me to help you find a specific genre?';
    } else if (message.includes('coaching') || message.includes('1-on-1') || message.includes('personal')) {
      return 'Our 1-on-1 coaching sessions are perfect for personalized learning! You can book sessions with our expert instructors. Check out the Coaching page for more details.';
    } else if (message.includes('price') || message.includes('cost') || message.includes('money')) {
      return 'Our courses are competitively priced and we offer early access discounts for founding members! You can see specific pricing on each course page.';
    } else if (message.includes('register') || message.includes('sign up') || message.includes('join')) {
      return 'You can register by clicking the "Join RaveClub" button in the top navigation. It\'s completely free to get started!';
    } else if (message.includes('event') || message.includes('workshop') || message.includes('meetup')) {
      return 'We have exciting events coming soon! Check out our Events page for DJ workshops, networking meetups, and live performances.';
    } else if (message.includes('community') || message.includes('forum') || message.includes('talk')) {
      return 'Join our community on Rave Talk! Share tips, ask questions, and connect with fellow DJs and producers.';
    } else if (message.includes('beginner') || message.includes('start') || message.includes('new')) {
      return 'Perfect! We have beginner-friendly courses and coaching sessions. Start with our DJ Fundamentals course and work your way up!';
    } else if (message.includes('equipment') || message.includes('gear') || message.includes('controller')) {
      return 'We can help you choose the right equipment! Our instructors can recommend DJ controllers, software, and other gear based on your budget and goals.';
    } else if (message.includes('help') || message.includes('support') || message.includes('question')) {
      return 'I\'m here to help! You can ask me about courses, coaching, registration, pricing, equipment, or anything else about RaveClub Academy.';
    } else if (message.includes('hello') || message.includes('hi') || message.includes('hey')) {
      return 'Hello! Welcome to RaveClub Academy! 🎧 I\'m here to help you with any questions about our DJ courses, coaching sessions, or platform. What would you like to know?';
    } else if (message.includes('thank') || message.includes('thanks')) {
      return 'You\'re very welcome! 😊 Is there anything else I can help you with today?';
    } else {
      return 'Thanks for your message! I\'m here to help with any questions about RaveClub Academy. You can ask about our courses, coaching sessions, events, equipment, or anything else!';
    }
  };

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSendMessage();
    }
  };

  if (!isOpen) return null;

  return (
    <div className="fixed bottom-4 right-4 w-96 h-[500px] max-w-[calc(100vw-2rem)] max-h-[calc(100vh-2rem)] bg-white dark:bg-dark-800 border border-gray-300 dark:border-dark-600 rounded-lg shadow-2xl z-50 flex flex-col">
      {/* Chat Header */}
      <div className="bg-primary-500 text-white p-4 rounded-t-lg flex justify-between items-center">
        <div className="flex items-center gap-3">
          <div className="w-3 h-3 bg-green-400 rounded-full animate-pulse"></div>
          <div>
            <h3 className="font-bold">🎧 Live Support</h3>
            <p className="text-sm text-primary-100">Online now • Usually responds in seconds</p>
          </div>
        </div>
        <div className="flex items-center gap-2">
          <button
            onClick={() => {
              setMessages([{
                id: '1',
                text: 'Welcome to RaveClub Academy! 🎧 How can I help you today?',
                sender: 'support',
                timestamp: new Date(),
                senderName: 'Support Team'
              }]);
              localStorage.removeItem('raveclub-chat-history');
            }}
            className="text-white hover:text-gray-200 transition-colors p-1"
            title="Clear chat history"
          >
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
            </svg>
          </button>
          <button
            onClick={onClose}
            className="text-white hover:text-gray-200 transition-colors"
          >
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
            </svg>
          </button>
        </div>
      </div>

      {/* Messages */}
      <div className="flex-1 overflow-y-auto p-4 space-y-4">
        {messages.map((message) => (
          <div
            key={message.id}
            className={`flex ${message.sender === 'user' ? 'justify-end' : 'justify-start'}`}
          >
            <div
              className={`max-w-[80%] p-3 rounded-lg ${
                message.sender === 'user'
                  ? 'bg-primary-500 text-white'
                  : 'bg-gray-100 dark:bg-dark-700 text-gray-900 dark:text-white'
              }`}
            >
              <p className="text-sm">{message.text}</p>
              <p className="text-xs mt-1 opacity-70">
                {message.senderName} • {message.timestamp.toLocaleTimeString()}
              </p>
            </div>
          </div>
        ))}
        
        {/* Quick Action Buttons - Show only for first message */}
        {messages.length === 1 && (
          <div className="flex flex-wrap gap-2">
            <button
              onClick={() => setNewMessage('I want to learn DJing')}
              className="px-3 py-1 bg-primary-100 dark:bg-primary-900 text-primary-700 dark:text-primary-300 rounded-full text-xs hover:bg-primary-200 dark:hover:bg-primary-800 transition-colors"
            >
              Learn DJing
            </button>
            <button
              onClick={() => setNewMessage('What courses do you offer?')}
              className="px-3 py-1 bg-primary-100 dark:bg-primary-900 text-primary-700 dark:text-primary-300 rounded-full text-xs hover:bg-primary-200 dark:hover:bg-primary-800 transition-colors"
            >
              View Courses
            </button>
            <button
              onClick={() => setNewMessage('I need help with equipment')}
              className="px-3 py-1 bg-primary-100 dark:bg-primary-900 text-primary-700 dark:text-primary-300 rounded-full text-xs hover:bg-primary-200 dark:hover:bg-primary-800 transition-colors"
            >
              Equipment Help
            </button>
            <button
              onClick={() => setNewMessage('How much does it cost?')}
              className="px-3 py-1 bg-primary-100 dark:bg-primary-900 text-primary-700 dark:text-primary-300 rounded-full text-xs hover:bg-primary-200 dark:hover:bg-primary-800 transition-colors"
            >
              Pricing
            </button>
          </div>
        )}
        
        {isTyping && (
          <div className="flex justify-start">
            <div className="bg-gray-100 dark:bg-dark-700 p-3 rounded-lg">
              <div className="flex items-center space-x-2">
                <span className="text-xs text-gray-500 dark:text-gray-400">Support Team is typing</span>
                <div className="flex space-x-1">
                  <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce"></div>
                  <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce" style={{ animationDelay: '0.1s' }}></div>
                  <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce" style={{ animationDelay: '0.2s' }}></div>
                </div>
              </div>
            </div>
          </div>
        )}
        <div ref={messagesEndRef} />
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
            onClick={handleSendMessage}
            disabled={!newMessage.trim()}
            className="px-4 py-2 bg-primary-500 text-white rounded-lg hover:bg-primary-600 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
          >
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 19l9 2-9-18-9 18 9-2zm0 0v-8" />
            </svg>
          </button>
        </div>
      </div>
    </div>
  );
}

// Chat Toggle Button Component
interface ChatToggleProps {
  onClick: () => void;
}

export function ChatToggle({ onClick }: ChatToggleProps) {
  return (
    <div className="fixed bottom-6 right-6 z-40">
      {/* Notification Badge */}
      <div className="absolute -top-1 -right-1 w-4 h-4 bg-red-500 rounded-full flex items-center justify-center">
        <div className="w-2 h-2 bg-white rounded-full animate-pulse"></div>
      </div>
      
      <button
        onClick={onClick}
        className="w-14 h-14 bg-primary-500 hover:bg-primary-600 text-white rounded-full shadow-lg hover:shadow-xl transition-all duration-300 flex items-center justify-center group"
        title="Live Chat Support - Click to start chatting!"
      >
        <svg className="w-6 h-6 group-hover:scale-110 transition-transform duration-300" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z" />
        </svg>
      </button>
      
      {/* Tooltip */}
      <div className="absolute bottom-full right-0 mb-2 px-3 py-1 bg-gray-900 text-white text-xs rounded-lg opacity-0 group-hover:opacity-100 transition-opacity duration-300 whitespace-nowrap">
        Need help? Chat with us!
        <div className="absolute top-full right-4 w-0 h-0 border-l-4 border-r-4 border-t-4 border-transparent border-t-gray-900"></div>
      </div>
    </div>
  );
}
