
import React from 'react';
import { Language } from '../../types';
import { services } from '../../constants';

interface ServicesPageProps {
  language: Language;
  t: { [key: string]: string };
}

const ServicesPage: React.FC<ServicesPageProps> = ({ language, t }) => {
  return (
    <div className="p-4 space-y-4">
      <h2 className="text-2xl font-bold text-gray-800 dark:text-white mb-6">{t.localServices}</h2>
      <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
        {services.map((service, idx) => (
          <div 
            key={service.id}
            className="bg-white dark:bg-gray-800 p-6 rounded-2xl shadow-lg hover:shadow-xl transform hover:scale-105 transition-all duration-300 cursor-pointer animate-pop-in"
            style={{ animationDelay: `${idx * 100}ms` }}
          >
            <div className={`${service.color} w-16 h-16 rounded-full flex items-center justify-center text-3xl mb-4 mx-auto`}>
              {service.icon}
            </div>
            <h3 className="text-center font-bold text-gray-800 dark:text-white">
              {language === 'en' ? service.name : service.nameAr}
            </h3>
          </div>
        ))}
      </div>
    </div>
  );
};

export default ServicesPage;
