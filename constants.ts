import { ChatRoom, NewsItem, Service, HistoricalPlace, Translations, Preference, MockChatMessage } from './types';

export const translations: Translations = {
  en: {
    appName: 'My Alex',
    signIn: 'Sign in with Google',
    welcome: 'Welcome to Alexandria',
    detectingLocation: 'Detecting your location...',
    chat: 'Chat',
    news: 'News',
    services: 'Services',
    history: 'History',
    chatRooms: 'Location Chat Rooms',
    localNews: 'Alexandria Local News',
    localServices: 'Local Services',
    historicalPlaces: 'Historical Places',
    askAlex: 'Ask Alex anything...',
    send: 'Send',
    autoJoined: 'Auto-joined based on your location',
    members: 'members',
    joined: 'Joined',
    alexName: 'Alex',
    aiAssistant: 'Your AI Assistant',
    alexWelcome: 'Hi! Ask me anything about Alexandria!',
    alexIsTyping: 'Alex is typing...',
    settings: 'Settings',
    myInterests: 'My Interests',
    save: 'Save',
    prefHistory: 'History',
    prefFood: 'Food',
    prefArt: 'Art & Culture',
    prefNightlife: 'Nightlife',
    prefFamily: 'Family Activities',
    // Onboarding
    onboardingWelcomeTitle: 'Meet Alex',
    onboardingWelcomeDesc: 'Your personal AI guide to discovering the best of Alexandria.',
    onboardingPersonalizationTitle: 'Tailored For You',
    onboardingPersonalizationDesc: 'Get recommendations based on your interests for a truly personal experience.',
    onboardingPrivacyTitle: 'Your Privacy Matters',
    onboardingPrivacyDesc: 'Your interests are saved on your device. You are always in control.',
    next: 'Next',
    getStarted: "Let's Chat",
    // Chat Room
    back: 'Back',
    typeMessage: 'Type a message...',
  },
  ar: {
    appName: 'إسكندريتي',
    signIn: 'تسجيل الدخول بجوجل',
    welcome: 'مرحباً بك في الإسكندرية',
    detectingLocation: 'جاري تحديد موقعك...',
    chat: 'دردشة',
    news: 'أخبار',
    services: 'خدمات',
    history: 'تاريخ',
    chatRooms: 'غرف الدردشة حسب الموقع',
    localNews: 'أخبار الإسكندرية المحلية',
    localServices: 'الخدمات المحلية',
    historicalPlaces: 'الأماكن التاريخية',
    askAlex: 'اسأل أليكس أي شيء...',
    send: 'إرسال',
    autoJoined: 'انضممت تلقائياً بناءً على موقعك',
    members: 'عضو',
    joined: 'منضم',
    alexName: 'ألكيس',
    aiAssistant: 'مساعدك الذكي',
    alexWelcome: 'مرحباً! اسألني أي شيء عن الإسكندرية!',
    alexIsTyping: 'ألكيس يكتب...',
    settings: 'الإعدادات',
    myInterests: 'اهتماماتي',
    save: 'حفظ',
    prefHistory: 'تاريخ',
    prefFood: 'طعام',
    prefArt: 'فن وثقافة',
    prefNightlife: 'حياة ليلية',
    prefFamily: 'أنشطة عائلية',
    // Onboarding
    onboardingWelcomeTitle: 'تعرف على ألكيس',
    onboardingWelcomeDesc: 'دليلك الذكي الشخصي لاكتشاف أفضل ما في الإسكندرية.',
    onboardingPersonalizationTitle: 'مخصص لك',
    onboardingPersonalizationDesc: 'احصل على توصيات بناءً على اهتماماتك لتجربة شخصية حقيقية.',
    onboardingPrivacyTitle: 'خصوصيتك تهمنا',
    onboardingPrivacyDesc: 'يتم حفظ اهتماماتك على جهازك. أنت دائمًا المتحكم.',
    next: 'التالي',
    getStarted: 'لنبدأ الدردشة',
    // Chat Room
    back: 'رجوع',
    typeMessage: 'اكتب رسالة...',
  },
};

export const preferenceOptions: {id: Preference, labelKey: string}[] = [
  { id: 'history', labelKey: 'prefHistory' },
  { id: 'food', labelKey: 'prefFood' },
  { id: 'art', labelKey: 'prefArt' },
  { id: 'nightlife', labelKey: 'prefNightlife' },
  { id: 'family', labelKey: 'prefFamily' },
];

export const chatRooms: ChatRoom[] = [
  { id: 1, name: 'Downtown', nameAr: 'وسط البلد', members: 234, color: 'from-blue-500 to-cyan-500', bgImage: 'https://picsum.photos/800/600?random=1' },
  { id: 2, name: 'Stanley', nameAr: 'ستانلي', members: 189, color: 'from-purple-500 to-pink-500', bgImage: 'https://picsum.photos/800/600?random=2' },
  { id: 3, name: 'Miami', nameAr: 'ميامي', members: 156, color: 'from-orange-500 to-red-500', bgImage: 'https://picsum.photos/800/600?random=3' },
  { id: 4, name: 'Smouha', nameAr: 'سموحة', members: 201, color: 'from-green-500 to-teal-500', bgImage: 'https://picsum.photos/800/600?random=4' },
  { id: 5, name: 'Montaza', nameAr: 'المنتزه', members: 178, color: 'from-indigo-500 to-blue-500', bgImage: 'https://picsum.photos/800/600?random=5' },
  { id: 6, name: 'Agami', nameAr: 'العجمي', members: 143, color: 'from-pink-500 to-rose-500', bgImage: 'https://picsum.photos/800/600?random=6' }
];

export const newsItems: NewsItem[] = [
  { id: 1, title: 'New Metro Line Expansion Announced', titleAr: 'الإعلان عن توسيع خط مترو جديد', time: '2h ago', image: 'https://picsum.photos/400/300?random=7' },
  { id: 2, title: 'Alexandria Library Hosts Cultural Festival', titleAr: 'مكتبة الإسكندرية تستضيف مهرجان ثقافي', time: '5h ago', image: 'https://picsum.photos/400/300?random=8' },
  { id: 3, title: 'Corniche Renovation Project Updates', titleAr: 'تحديثات مشروع تجديد الكورنيش', time: '8h ago', image: 'https://picsum.photos/400/300?random=9' },
  { id: 4, title: 'Local Artists Exhibition This Weekend', titleAr: 'معرض فنانين محليين هذا الأسبوع', time: '1d ago', image: 'https://picsum.photos/400/300?random=10' }
];

export const services: Service[] = [
  { id: 1, name: 'Healthcare', nameAr: 'الرعاية الصحية', icon: '🏥', color: 'bg-red-500' },
  { id: 2, name: 'Education', nameAr: 'التعليم', icon: '📖', color: 'bg-blue-500' },
  { id: 3, name: 'Transportation', nameAr: 'المواصلات', icon: '🚌', color: 'bg-green-500' },
  { id: 4, name: 'Restaurants', nameAr: 'المطاعم', icon: '🍽️', color: 'bg-orange-500' },
  { id: 5, name: 'Shopping', nameAr: 'التسوق', icon: '🛍️', color: 'bg-purple-500' },
  { id: 6, name: 'Entertainment', nameAr: 'الترفيه', icon: '🎭', color: 'bg-pink-500' }
];

export const historicalPlaces: HistoricalPlace[] = [
  { id: 1, name: 'Qaitbay Citadel', nameAr: 'قلعة قايتباي', period: '15th Century', image: 'https://picsum.photos/600/400?random=11' },
  { id: 2, name: 'Roman Amphitheatre', nameAr: 'المسرح الروماني', period: '2nd Century', image: 'https://picsum.photos/600/400?random=12' },
  { id: 3, name: 'Bibliotheca Alexandrina', nameAr: 'مكتبة الإسكندرية', period: 'Modern Revival', image: 'https://picsum.photos/600/400?random=13' },
  { id: 4, name: 'Montaza Palace', nameAr: 'قصر المنتزه', period: '20th Century', image: 'https://picsum.photos/600/400?random=14' },
  { id: 5, name: 'Pompey\'s Pillar', nameAr: 'عمود السواري', period: '3rd Century', image: 'https://picsum.photos/600/400?random=15' },
  { id: 6, name: 'Catacombs of Kom el Shoqafa', nameAr: 'كاتاكومب كوم الشقافة', period: '2nd Century', image: 'https://picsum.photos/600/400?random=16' }
];

export const mockChatMessages: { [key: number]: MockChatMessage[] } = {
  1: [
    { id: 1, user: { name: 'Nour', avatar: '😊' }, text: 'Best place for koshary around here?', timestamp: '10:30 AM' },
    { id: 2, user: { name: 'Ali', avatar: '😎' }, text: 'Abou Tarek is a classic!', timestamp: '10:32 AM' },
    { id: 3, user: { name: 'Fatima', avatar: '😇' }, text: 'I agree, you can\'t go wrong with Abou Tarek.', timestamp: '10:35 AM' },
  ],
  2: [
    { id: 1, user: { name: 'Youssef', avatar: '🤔' }, text: 'Is the bridge crowded tonight?', timestamp: '6:00 PM' },
    { id: 2, user: { name: 'Layla', avatar: '😁' }, text: 'A little bit, but the view is worth it!', timestamp: '6:05 PM' },
  ],
  3: [
    { id: 1, user: { name: 'Hassan', avatar: '😄' }, text: 'Perfect beach day today!', timestamp: '1:15 PM' },
  ]
};
