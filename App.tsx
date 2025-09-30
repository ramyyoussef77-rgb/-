import React, { useState, useEffect } from 'react';
import { X } from 'lucide-react';
import { Page, Language, ChatRoom, Preference, ChatView } from './types';
import { translations, chatRooms, preferenceOptions } from './constants';
import LoginPage from './components/LoginPage';
import LoadingPage from './components/LoadingPage';
import Header from './components/Header';
import BottomNav from './components/BottomNav';
import ChatPage from './components/pages/ChatPage';
import NewsPage from './components/pages/NewsPage';
import ServicesPage from './components/pages/ServicesPage';
import HistoryPage from './components/pages/HistoryPage';
import AlexAssistant from './components/AlexAssistant';
import AlexOnboarding from './components/AlexOnboarding';
import ChatRoomPage from './components/pages/ChatRoomPage';

const App: React.FC = () => {
  const [currentPage, setCurrentPage] = useState<Page>('login');
  const [language, setLanguage] = useState<Language>('en');
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [userLocation, setUserLocation] = useState<string | null>(null);
  const [autoJoinedRoom, setAutoJoinedRoom] = useState<ChatRoom | null>(null);
  const [preferences, setPreferences] = useState<Preference[]>([]);
  const [showSettings, setShowSettings] = useState(false);
  const [showAlexChat, setShowAlexChat] = useState(false);
  const [showOnboarding, setShowOnboarding] = useState(false);
  
  const [chatView, setChatView] = useState<ChatView>('list');
  const [selectedChatRoom, setSelectedChatRoom] = useState<ChatRoom | null>(null);

  const t = translations[language];

  const handleLogin = () => {
    setIsLoggedIn(true);
    setCurrentPage('loading');
  };
  
  const handleNavClick = (page: Page) => {
    if (page !== 'login' && page !== 'loading') {
      if (page === 'chat') {
        setChatView('list');
        setSelectedChatRoom(null);
      }
      setCurrentPage(page);
    }
  }

  const handleSelectChatRoom = (room: ChatRoom) => {
    setSelectedChatRoom(room);
    setChatView('room');
  };

  const handleLeaveChatRoom = () => {
    setChatView('list');
    setSelectedChatRoom(null);
  };

  const handleOpenAlex = () => {
    const hasSeenOnboarding = localStorage.getItem('alexOnboardingSeen') === 'true';
    if (!hasSeenOnboarding) {
      setShowOnboarding(true);
    } else {
      setShowAlexChat(true);
    }
  };

  const handleCloseAlex = () => {
    setShowAlexChat(false);
  };

  const handleOnboardingComplete = () => {
    localStorage.setItem('alexOnboardingSeen', 'true');
    setShowOnboarding(false);
    setShowAlexChat(true);
  };

  useEffect(() => {
    if (currentPage === 'loading') {
      const locationTimer = setTimeout(() => {
        const randomRoom = chatRooms[Math.floor(Math.random() * chatRooms.length)];
        setUserLocation(randomRoom.name);
        setAutoJoinedRoom(randomRoom);
        setCurrentPage('chat');
      }, 2000);
      return () => clearTimeout(locationTimer);
    }
  }, [currentPage]);
  
  useEffect(() => {
    document.documentElement.dir = language === 'ar' ? 'rtl' : 'ltr';
    document.documentElement.lang = language;
  }, [language]);


  const renderContent = () => {
    switch (currentPage) {
      case 'chat':
        if (chatView === 'room' && selectedChatRoom) {
          return <ChatRoomPage room={selectedChatRoom} onBack={handleLeaveChatRoom} language={language} t={t} />;
        }
        return <ChatPage autoJoinedRoom={autoJoinedRoom} language={language} t={t} onSelectRoom={handleSelectChatRoom} />;
      case 'news':
        return <NewsPage language={language} t={t} />;
      case 'services':
        return <ServicesPage language={language} t={t} />;
      case 'history':
        return <HistoryPage language={language} t={t} />;
      default:
        return <ChatPage autoJoinedRoom={autoJoinedRoom} language={language} t={t} onSelectRoom={handleSelectChatRoom} />;
    }
  };

  const SettingsModal = () => {
    const [tempPreferences, setTempPreferences] = useState<Preference[]>(preferences);

    const handleTogglePreference = (preference: Preference) => {
      setTempPreferences(prev => 
        prev.includes(preference)
          ? prev.filter(p => p !== preference)
          : [...prev, preference]
      );
    };

    const handleSave = () => {
      setPreferences(tempPreferences);
      setShowSettings(false);
    };

    return (
      <div className="fixed inset-0 bg-black/60 z-50 flex items-center justify-center p-4 animate-fade-in" onClick={() => setShowSettings(false)}>
        <div className="bg-white dark:bg-gray-800 rounded-2xl p-6 w-full max-w-md animate-pop-in" onClick={e => e.stopPropagation()}>
          <div className="flex justify-between items-center mb-6">
            <h3 className="text-xl font-bold text-gray-800 dark:text-white">{t.myInterests}</h3>
            <button onClick={() => setShowSettings(false)} className="text-gray-400 hover:text-gray-600 dark:hover:text-gray-200">
              <X className="w-5 h-5" />
            </button>
          </div>
          <div className="space-y-3">
            {preferenceOptions.map(option => (
              <label key={option.id} className="flex items-center space-x-3 p-3 bg-gray-50 dark:bg-gray-700/50 rounded-lg cursor-pointer hover:bg-gray-100 dark:hover:bg-gray-700 transition-colors">
                <input
                  type="checkbox"
                  checked={tempPreferences.includes(option.id)}
                  onChange={() => handleTogglePreference(option.id)}
                  className="w-5 h-5 rounded text-purple-600 border-gray-300 dark:border-gray-600 dark:bg-gray-900 dark:checked:bg-purple-600 focus:ring-purple-500"
                />
                <span className="text-gray-700 dark:text-gray-200">{t[option.labelKey]}</span>
              </label>
            ))}
          </div>
          <div className="mt-8 text-right">
            <button
              onClick={handleSave}
              className="px-6 py-2 bg-gradient-to-r from-purple-500 to-pink-500 text-white rounded-full font-semibold hover:shadow-lg transition-all duration-300"
            >
              {t.save}
            </button>
          </div>
        </div>
      </div>
    );
  };

  if (currentPage === 'login') {
    return <LoginPage onLogin={handleLogin} language={language} onLanguageChange={setLanguage} t={t} />;
  }

  if (currentPage === 'loading') {
    return <LoadingPage t={t} />;
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-purple-50 to-pink-50 dark:from-gray-900 dark:via-purple-900 dark:to-blue-900 text-gray-900 dark:text-gray-100">
      {showSettings && <SettingsModal />}
      {showOnboarding && <AlexOnboarding onComplete={handleOnboardingComplete} t={t} language={language} />}
      
      {chatView === 'list' && <Header language={language} onLanguageChange={setLanguage} onShowSettings={() => setShowSettings(true)} t={t} />}
      
      <main className={`container mx-auto pb-28 ${chatView === 'list' ? 'pt-4' : 'pt-0'}`}>
        {renderContent()}
      </main>
      
      {chatView === 'list' && <BottomNav currentPage={currentPage} onNavClick={handleNavClick} t={t} />}
      
      <AlexAssistant 
        language={language} 
        t={t} 
        preferences={preferences} 
        showChat={showAlexChat}
        onFABClick={handleOpenAlex}
        onCloseChat={handleCloseAlex}
      />
    </div>
  );
};

export default App;
