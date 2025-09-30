import React from 'react';
import { Language } from '../../types';
import { newsItems } from '../../constants';

interface NewsPageProps {
  language: Language;
  t: { [key: string]: string };
}

const NewsPage: React.FC<NewsPageProps> = ({ language, t }) => {
  return (
    <div className="p-4">
      <h2 className="text-2xl font-bold text-gray-800 dark:text-white mb-6">{t.localNews}</h2>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {newsItems.map((item, idx) => (
          <div 
            key={item.id}
            className="bg-white dark:bg-gray-800 rounded-2xl shadow-lg hover:shadow-xl transform hover:-translate-y-1 transition-all duration-300 cursor-pointer overflow-hidden animate-slide-in-left"
            style={{ animationDelay: `${idx * 100}ms` }}
          >
            <div className="aspect-video">
              <img 
                src={item.image} 
                alt={language === 'en' ? item.title : item.titleAr}
                className="w-full h-full object-cover"
              />
            </div>
            <div className="p-6">
              <h3 className="text-lg font-bold text-gray-800 dark:text-white mb-2">
                {language === 'en' ? item.title : item.titleAr}
              </h3>
              <p className="text-sm text-gray-500 dark:text-gray-400">{item.time}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default NewsPage;
