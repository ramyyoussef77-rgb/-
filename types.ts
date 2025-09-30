export type Page = 'login' | 'loading' | 'chat' | 'news' | 'services' | 'history';
export type Language = 'en' | 'ar';
export type ChatView = 'list' | 'room';

export interface Translations {
  [key: string]: {
    [key: string]: string;
  };
}

export interface ChatRoom {
  id: number;
  name: string;
  nameAr: string;
  members: number;
  color: string;
  bgImage: string;
}

export interface NewsItem {
  id: number;
  title: string;
  titleAr: string;
  time: string;
  image: string;
}

export interface Service {
  id: number;
  name: string;
  nameAr: string;
  icon: string;
  color: string;
}

export interface HistoricalPlace {
  id: number;
  name: string;
  nameAr: string;
  period: string;
  image: string;
}

export interface AlexChatMessage {
  role: 'user' | 'model';
  text: string;
}

export type Preference = 'history' | 'food' | 'art' | 'nightlife' | 'family';

export interface MockChatMessage {
  id: number;
  user: {
    name: string;
    avatar: string; // Using emoji for simplicity
  };
  text: string;
  timestamp: string;
}
