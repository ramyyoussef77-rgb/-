
import React from 'react';
import { Language } from '../../types';
import { historicalPlaces } from '../../constants';

interface HistoryPageProps {
  language: Language;
  t: { [key: string]: string };
}

const HistoryPage: React.FC<HistoryPageProps> = ({ language, t }) => {
  return (
    <div className="p-4 space-y-4">
      <h2 className="text-2xl font-bold text-gray-800 dark:text-white mb-6">{t.historicalPlaces}</h2>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {historicalPlaces.map((place, idx) => (
          <div 
            key={place.id}
            className="bg-white dark:bg-gray-800 rounded-2xl shadow-lg hover:shadow-xl transform hover:-translate-y-1 transition-all duration-300 cursor-pointer overflow-hidden animate-fade-in"
            style={{ animationDelay: `${idx * 100}ms` }}
          >
            <div 
              className="h-48 bg-cover bg-center"
              style={{ backgroundImage: `url(${place.image})` }}
            ></div>
            <div className="p-6">
              <h3 className="text-xl font-bold text-gray-800 dark:text-white">
                {language === 'en' ? place.name : place.nameAr}
              </h3>
              <p className="text-sm text-gray-600 dark:text-gray-400 mt-2">{place.period}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default HistoryPage;
