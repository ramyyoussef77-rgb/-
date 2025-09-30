
import React from 'react';
import { MessageCircle, Newspaper, Briefcase, Landmark } from 'lucide-react';
import { Page } from '../types';

interface BottomNavProps {
  currentPage: Page;
  onNavClick: (page: Page) => void;
  t: { [key: string]: string };
}

const navItems = [
  { id: 'chat' as Page, icon: MessageCircle },
  { id: 'news' as Page, icon: Newspaper },
  { id: 'services' as Page, icon: Briefcase },
  { id: 'history' as Page, icon: Landmark },
];

const BottomNav: React.FC<BottomNavProps> = ({ currentPage, onNavClick, t }) => {
  return (
    <nav className="fixed bottom-0 left-0 right-0 bg-white/80 dark:bg-gray-800/80 backdrop-blur-lg shadow-[0_-5px_15px_-5px_rgba(0,0,0,0.1)] z-20">
      <div className="container mx-auto px-4 py-3">
        <div className="flex justify-around items-center">
          {navItems.map(item => (
            <button
              key={item.id}
              onClick={() => onNavClick(item.id)}
              className={`flex flex-col items-center space-y-1 transition-all duration-300 ${
                currentPage === item.id 
                  ? 'text-purple-600 dark:text-purple-400 scale-110' 
                  : 'text-gray-500 dark:text-gray-400 hover:text-purple-500 dark:hover:text-purple-300'
              }`}
            >
              <item.icon className="w-6 h-6" />
              <span className="text-xs font-medium">{t[item.id]}</span>
            </button>
          ))}
        </div>
      </div>
    </nav>
  );
};

export default BottomNav;
