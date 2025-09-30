
import React from 'react';
import { MapPin } from 'lucide-react';

interface LoadingPageProps {
  t: { [key: string]: string };
}

const LoadingPage: React.FC<LoadingPageProps> = ({ t }) => {
  return (
    <div 
      className="min-h-screen flex items-center justify-center relative overflow-hidden"
      style={{
        backgroundImage: 'url(https://picsum.photos/1920/1080?random=1)',
        backgroundSize: 'cover',
        backgroundPosition: 'center'
      }}
    >
      <div className="absolute inset-0 bg-gradient-to-br from-blue-900/80 via-purple-900/80 to-pink-900/80"></div>
      
      <div className="relative z-10 text-center space-y-6 px-4">
        <div className="w-20 h-20 mx-auto">
          <MapPin className="w-full h-full text-white animate-bounce" />
        </div>
        <p className="text-2xl text-white font-semibold animate-pulse">{t.detectingLocation}</p>
      </div>
    </div>
  );
};

export default LoadingPage;
