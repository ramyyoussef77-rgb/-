import React, { useState, useRef, useEffect } from 'react';
import { Send, X } from 'lucide-react';
import { Language, AlexChatMessage, Preference } from '../types';
import { getAlexResponseStream } from '../services/geminiService';

interface AlexAssistantProps {
  language: Language;
  t: { [key: string]: string };
  preferences: Preference[];
  showChat: boolean;
  onFABClick: () => void;
  onCloseChat: () => void;
}

const AlexAssistant: React.FC<AlexAssistantProps> = ({ language, t, preferences, showChat, onFABClick, onCloseChat }) => {
  const [alexMessage, setAlexMessage] = useState('');
  const [alexChat, setAlexChat] = useState<AlexChatMessage[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  const chatContainerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (chatContainerRef.current) {
      chatContainerRef.current.scrollTop = chatContainerRef.current.scrollHeight;
    }
  }, [alexChat]);
  
  useEffect(() => {
    // Scroll to bottom when a new message starts streaming
    if (isLoading && chatContainerRef.current) {
      const observer = new MutationObserver(() => {
        if(chatContainerRef.current) {
          chatContainerRef.current.scrollTop = chatContainerRef.current.scrollHeight;
        }
      });
      observer.observe(chatContainerRef.current, { childList: true, subtree: true });
      return () => observer.disconnect();
    }
  }, [isLoading]);

  const handleSendMessage = async () => {
    if (!alexMessage.trim() || isLoading) return;

    const userMessageText = alexMessage;
    const userMessage: AlexChatMessage = { role: 'user', text: userMessageText };
    
    setAlexChat(prev => [...prev, userMessage]);
    setAlexMessage('');
    setIsLoading(true);

    try {
      setAlexChat(prev => [...prev, { role: 'model', text: '' }]);

      const responseStream = getAlexResponseStream(userMessageText, language, preferences);
      for await (const chunk of responseStream) {
        setAlexChat(prev => {
          const updatedChat = [...prev];
          const lastMessage = updatedChat[updatedChat.length - 1];
          if (lastMessage && lastMessage.role === 'model') {
            lastMessage.text += chunk;
          }
          return updatedChat;
        });
      }
    } catch (error) {
      console.error("Streaming error:", error);
      setAlexChat(prev => {
        const updatedChat = [...prev];
        const lastMessage = updatedChat[updatedChat.length - 1];
        if (lastMessage && lastMessage.role === 'model' && lastMessage.text === '') {
           lastMessage.text = language === 'ar' 
            ? "عذراً، حدث خطأ ما. حاول مرة أخرى." 
            : "Sorry, something went wrong. Please try again.";
        }
        return updatedChat;
      });
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <>
      {!showChat && (
        <button
          onClick={onFABClick}
          aria-label={t.askAlex}
          className="fixed bottom-24 right-6 w-16 h-16 bg-gradient-to-r from-purple-500 to-pink-500 rounded-full shadow-2xl flex items-center justify-center text-white font-bold text-2xl hover:scale-110 transition-transform duration-300 animate-float"
        >
          <div className="absolute inset-0 rounded-full bg-purple-400 pulse-ring"></div>
          A
        </button>
      )}

      {showChat && (
        <div className="fixed bottom-24 right-6 w-80 max-w-[calc(100vw-3rem)] bg-white dark:bg-gray-800 rounded-3xl shadow-2xl animate-pop-in flex flex-col z-30">
          <div className="bg-gradient-to-r from-purple-500 to-pink-500 p-4 rounded-t-3xl flex items-center justify-between flex-shrink-0">
            <div className="flex items-center space-x-3">
              <div className="w-10 h-10 bg-white rounded-full flex items-center justify-center text-purple-600 font-bold text-xl">A</div>
              <div className="text-white">
                <h3 className="font-bold">{t.alexName}</h3>
                <p className="text-xs opacity-90">{t.aiAssistant}</p>
              </div>
            </div>
            <button onClick={onCloseChat} className="text-white hover:bg-white/20 rounded-full p-1 transition-colors">
              <X className="w-5 h-5" />
            </button>
          </div>
          
          <div ref={chatContainerRef} className="h-64 overflow-y-auto p-4 space-y-3 flex-grow" aria-live="polite" aria-atomic="false">
            {alexChat.length === 0 ? (
              <div className="text-center text-gray-500 dark:text-gray-400 py-8">
                <p className="text-sm">{t.alexWelcome}</p>
              </div>
            ) : (
              alexChat.map((msg, idx) => (
                <div key={idx} className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}>
                  <div className={`max-w-[85%] p-3 rounded-2xl whitespace-pre-wrap ${
                    msg.role === 'user' 
                      ? 'bg-gradient-to-r from-purple-500 to-pink-500 text-white chat-bubble-user' 
                      : 'bg-gray-100 dark:bg-gray-700 text-gray-800 dark:text-white chat-bubble-model'
                  }`}>
                    {msg.text}
                    {isLoading && msg.role === 'model' && idx === alexChat.length - 1 && (
                      <span className="animate-pulse">▋</span>
                    )}
                  </div>
                </div>
              ))
            )}
            {isLoading && alexChat[alexChat.length-1]?.role === 'user' && (
               <div className="flex justify-start">
                  <div className="max-w-[85%] p-3 rounded-2xl bg-gray-100 dark:bg-gray-700 text-gray-800 dark:text-white chat-bubble-model">
                     <div className="flex items-center space-x-2">
                        <span className="w-2 h-2 bg-gray-400 rounded-full animate-pulse delay-0"></span>
                        <span className="w-2 h-2 bg-gray-400 rounded-full animate-pulse delay-200"></span>
                        <span className="w-2 h-2 bg-gray-400 rounded-full animate-pulse delay-400"></span>
                     </div>
                  </div>
               </div>
            )}
          </div>
          
          <div className="p-4 border-t dark:border-gray-700 flex-shrink-0">
            <div className="flex space-x-2">
              <input
                type="text"
                value={alexMessage}
                onChange={(e) => setAlexMessage(e.target.value)}
                onKeyPress={(e) => e.key === 'Enter' && handleSendMessage()}
                placeholder={t.askAlex}
                className="flex-1 px-4 py-2 border dark:border-gray-600 rounded-full focus:outline-none focus:ring-2 focus:ring-purple-500 dark:bg-gray-700 dark:text-white"
                disabled={isLoading}
              />
              <button
                onClick={handleSendMessage}
                className="bg-gradient-to-r from-purple-500 to-pink-500 text-white p-2 rounded-full hover:shadow-lg disabled:opacity-50 disabled:cursor-not-allowed transition-all duration-300"
                disabled={isLoading || !alexMessage.trim()}
              >
                <Send className="w-5 h-5" />
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
};

export default AlexAssistant;
