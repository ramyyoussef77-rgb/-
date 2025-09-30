import React from 'react';
import { MessageCircle, MapPin } from 'lucide-react';
import { ChatRoom, Language } from '../../types';
import { chatRooms } from '../../constants';

interface ChatPageProps {
  autoJoinedRoom: ChatRoom | null;
  language: Language;
  t: { [key: string]: string };
  onSelectRoom: (room: ChatRoom) => void;
}

const ChatPage: React.FC<ChatPageProps> = ({ autoJoinedRoom, language, t, onSelectRoom }) => {
  return (
    <div className="p-4 space-y-4">
      <h2 className="text-2xl font-bold text-gray-800 dark:text-white mb-6">{t.chatRooms}</h2>
      
      {autoJoinedRoom && (
        <div className="bg-gradient-to-r from-green-500 to-emerald-500 p-4 rounded-2xl shadow-lg mb-6 animate-slide-in-left">
          <div className="flex items-center space-x-3 text-white">
            <MapPin className="w-6 h-6" />
            <div>
              <p className="font-semibold">{t.autoJoined}</p>
              <p className="text-sm opacity-90">{language === 'en' ? autoJoinedRoom.name : autoJoinedRoom.nameAr}</p>
            </div>
          </div>
        </div>
      )}

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {chatRooms.map((room, idx) => (
          <button 
            key={room.id}
            onClick={() => onSelectRoom(room)}
            className="relative h-48 rounded-2xl shadow-lg hover:shadow-xl transform hover:scale-105 transition-all duration-300 cursor-pointer overflow-hidden animate-fade-in text-left w-full"
            style={{ 
              animationDelay: `${idx * 100}ms`,
              backgroundImage: `url(${room.bgImage})`,
              backgroundSize: 'cover',
              backgroundPosition: 'center'
            }}
            aria-label={`${language === 'en' ? room.name : room.nameAr} chat room`}
          >
            <div className={`absolute inset-0 bg-gradient-to-br ${room.color} opacity-80`}></div>
            <div className="relative h-full p-6 flex flex-col justify-between text-white">
              <div className="flex items-center justify-between">
                <div>
                  <h3 className="text-2xl font-bold drop-shadow-lg">{language === 'en' ? room.name : room.nameAr}</h3>
                  <p className="text-sm opacity-90">{room.members} {t.members}</p>
                </div>
                <MessageCircle className="w-8 h-8" />
              </div>
              {autoJoinedRoom?.id === room.id && (
                <div className="bg-white/20 backdrop-blur-sm px-3 py-1 rounded-full text-xs font-medium w-fit">
                  ✓ {t.joined}
                </div>
              )}
            </div>
          </button>
        ))}
      </div>
    </div>
  );
};

export default ChatPage;
