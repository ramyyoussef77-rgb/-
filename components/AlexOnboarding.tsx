import React, { useState } from 'react';
import { MessageCircle, Sparkles, ShieldCheck } from 'lucide-react';
import { Language } from '../types';

interface AlexOnboardingProps {
  onComplete: () => void;
  language: Language;
  t: { [key: string]: string };
}

const AlexOnboarding: React.FC<AlexOnboardingProps> = ({ onComplete, language, t }) => {
  const [step, setStep] = useState(0);

  const onboardingSteps = [
    {
      icon: MessageCircle,
      titleKey: 'onboardingWelcomeTitle',
      descKey: 'onboardingWelcomeDesc',
    },
    {
      icon: Sparkles,
      titleKey: 'onboardingPersonalizationTitle',
      descKey: 'onboardingPersonalizationDesc',
    },
    {
      icon: ShieldCheck,
      titleKey: 'onboardingPrivacyTitle',
      descKey: 'onboardingPrivacyDesc',
    },
  ];

  const currentStep = onboardingSteps[step];
  const Icon = currentStep.icon;

  const handleNext = () => {
    if (step < onboardingSteps.length - 1) {
      setStep(s => s + 1);
    } else {
      onComplete();
    }
  };

  return (
    <div className="fixed inset-0 bg-black/60 z-40 flex items-center justify-center p-4 animate-fade-in">
      <div className="bg-white dark:bg-gray-800 rounded-3xl p-8 w-full max-w-sm text-center animate-pop-in flex flex-col items-center">
        <div className="w-20 h-20 bg-gradient-to-br from-purple-500 to-pink-500 text-white rounded-full flex items-center justify-center mb-6">
          <Icon className="w-10 h-10" />
        </div>
        
        <h2 className="text-2xl font-bold text-gray-800 dark:text-white mb-3">{t[currentStep.titleKey]}</h2>
        <p className="text-gray-600 dark:text-gray-300 mb-8 px-4">{t[currentStep.descKey]}</p>

        <div className="flex items-center justify-center space-x-2 mb-8">
          {onboardingSteps.map((_, index) => (
            <div
              key={index}
              className={`w-2 h-2 rounded-full transition-all duration-300 ${step === index ? 'bg-purple-500 w-4' : 'bg-gray-300 dark:bg-gray-600'}`}
            />
          ))}
        </div>

        <button
          onClick={handleNext}
          className="w-full px-6 py-3 bg-gradient-to-r from-purple-500 to-pink-500 text-white rounded-full font-semibold hover:shadow-lg transition-all duration-300 transform hover:scale-105"
        >
          {step < onboardingSteps.length - 1 ? t.next : t.getStarted}
        </button>
      </div>
    </div>
  );
};

export default AlexOnboarding;
