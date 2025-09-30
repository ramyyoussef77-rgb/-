import React, { useState, useEffect, useRef } from 'react';
import { ArrowLeft, Send } from 'lucide-react';
import { ChatRoom, Language, MockChatMessage } from '../../types';
import { mockChatMessages } from '../../constants';

interface ChatRoomPageProps {
  room: ChatRoom;
  onBack: () => void;
  language: Language;
  t: { [key: string]: string };
}

const ChatRoomPage: React.FC<ChatRoomPageProps> = ({ room, onBack, language, t }) => {
  const [messages, setMessages] = useState<MockChatMessage[]>(mockChatMessages[room.id] || []);
  const [newMessage, setNewMessage] = useState('');
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  const handleSendMessage = () => {
    if (newMessage.trim() === '') return;

    const myMessage: MockChatMessage = {
      id: Date.now(),
      user: {
        name: 'You',
        avatar: '👤',
      },
      text: newMessage.trim(),
      timestamp: new Date().toLocaleTimeString(language === 'ar' ? 'ar-EG' : 'en-US', { hour: '2-digit', minute: '2-digit' }),
    };

    setMessages(prev => [...prev, myMessage]);
    setNewMessage('');
  };

  const handleKeyPress = (event: React.KeyboardEvent<HTMLInputElement>) => {
    if (event.key === 'Enter') {
      handleSendMessage();
    }
  };

  return (
    <div className="h-screen flex flex-col bg-gray-50 dark:bg-gray-900">
      {/* Header */}
      <header className="sticky top-0 z-20 bg-white/80 dark:bg-gray-800/80 backdrop-blur-lg shadow-md flex-shrink-0">
        <div className="container mx-auto px-4 py-4 flex items-center">
          <button onClick={onBack} className="p-2 -ml-2 mr-2 text-gray-600 dark:text-gray-300 hover:bg-gray-200 dark:hover:bg-gray-700 rounded-full transition-colors">
            {language === 'ar' ? <ArrowLeft className="w-6 h-6 transform scale-x-[-1]" /> : <ArrowLeft className="w-6 h-6" />}
            <span className="sr-only">{t.back}</span>
          </button>
          <div className="text-center flex-grow">
            <h2 className="text-xl font-bold bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
              {language === 'en' ? room.name : room.nameAr}
            </h2>
            <p className="text-xs text-gray-500 dark:text-gray-400">{room.members} {t.members}</p>
          </div>
          <div className="w-8"></div> {/* Spacer */}
        </div>
      </header>

      {/* Chat Messages */}
      <main className="flex-grow overflow-y-auto p-4 space-y-4">
        {messages.map((msg) => {
          const isYou = msg.user.name === 'You';
          return (
            <div
              key={msg.id}
              className={`flex items-start gap-3 max-w-xs ${isYou ? 'ml-auto flex-row-reverse' : ''}`}
            >
              <div className="w-10 h-10 rounded-full bg-gray-200 dark:bg-gray-700 flex items-center justify-center text-xl flex-shrink-0">
                {msg.user.avatar}
              </div>
              <div className={`flex flex-col ${isYou ? 'items-end' : 'items-start'}`}>
                <div className={`flex items-baseline gap-2 ${isYou ? 'flex-row-reverse' : ''}`}>
                  <p className="font-bold text-gray-800 dark:text-gray-200">{msg.user.name}</p>
                  <p className="text-xs text-gray-400">{msg.timestamp}</p>
                </div>
                <div className={`p-3 rounded-lg shadow-sm max-w-full ${isYou
                  ? 'bg-purple-600 text-white rounded-br-none'
                  : 'bg-white dark:bg-gray-800 text-gray-700 dark:text-gray-300 rounded-tl-none'
                  }`}
                >
                  <p className="break-words">{msg.text}</p>
                </div>
              </div>
            </div>
          );
        })}
        <div ref={messagesEndRef} />
      </main>

      {/* Message Input */}
      <footer className="sticky bottom-0 bg-white dark:bg-gray-800 p-4 border-t dark:border-gray-700 flex-shrink-0">
        <div className="flex space-x-2">
            <input
                type="text"
                value={newMessage}
                onChange={(e) => setNewMessage(e.target.value)}
                onKeyPress={handleKeyPress}
                placeholder={t.typeMessage}
                className="flex-1 px-4 py-2 border dark:border-gray-600 rounded-full focus:outline-none focus:ring-2 focus:ring-purple-500 dark:bg-gray-700 dark:text-white"
            />
            <button
                onClick={handleSendMessage}
                disabled={!newMessage.trim()}
                aria-label={t.send}
                className="bg-gradient-to-r from-purple-500 to-pink-500 text-white p-3 rounded-full hover:shadow-lg disabled:opacity-50 disabled:cursor-not-allowed transition-all duration-300"
            >
                <Send className="w-5 h-5" />
            </button>
        </div>
      </footer>
    </div>
  );
};

export default ChatRoomPage;
