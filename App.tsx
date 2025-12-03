
import React, { useState } from 'react';
import { Step, UserProfile } from './types';
import { EmailLogin } from './components/EmailLogin';
import { LocationSetup } from './components/LocationSetup';
import { InterestProfile } from './components/InterestProfile';
import { BusinessDiscovery } from './components/BusinessDiscovery';
import { SuccessView } from './components/SuccessView';
import { Sun, Moon, ArrowLeft } from 'lucide-react';

const App: React.FC = () => {
  const [step, setStep] = useState<Step>('PHONE');
  const [isDarkMode, setIsDarkMode] = useState(true);
  const [userProfile, setUserProfile] = useState<UserProfile>({
    email: '',
    name: '',
    age: '',
    gender: '',
    area: '',
    city: '',
    interests: [],
  });

  const handleLoginComplete = (email: string) => {
    setUserProfile((prev) => ({ ...prev, email: email }));
    setStep('INTERESTS');
  };

  const handleInterestComplete = (profileData: Partial<UserProfile>) => {
    setUserProfile((prev) => ({ ...prev, ...profileData }));
    setStep('LOCATION');
  };

  const handleLocationSubmit = (data: { area: string; city: string }) => {
    setUserProfile((prev) => ({ ...prev, ...data }));
    setStep('BUSINESS_SEARCH');
  };

  const handleBusinessNext = () => {
    setStep('SUCCESS');
  };

  const toggleTheme = () => {
    setIsDarkMode(!isDarkMode);
  };

  const handleBack = () => {
    switch (step) {
      case 'INTERESTS':
        setStep('PHONE');
        break;
      case 'LOCATION':
        setStep('INTERESTS');
        break;
      case 'BUSINESS_SEARCH':
        setStep('LOCATION');
        break;
      case 'SUCCESS':
        setStep('BUSINESS_SEARCH');
        break;
      default:
        break;
    }
  };

  return (
    <div 
      className={`min-h-screen w-full flex flex-col font-sans relative overflow-hidden transition-colors duration-500 ${
        isDarkMode ? 'bg-blue-900 text-white' : 'bg-sky-200 text-slate-900'
      }`}
    >
      {/* Background decoration/glow - Dynamic based on theme */}
      <div 
        className={`absolute top-[-10%] left-1/2 -translate-x-1/2 w-[800px] h-[500px] rounded-full blur-[100px] pointer-events-none transition-colors duration-500 ${
          isDarkMode ? 'bg-blue-600/30' : 'bg-white/40'
        }`}
      ></div>

      {/* Global Header */}
      <header className="w-full px-6 py-6 flex items-center justify-between relative z-20">
        <div className="flex items-center gap-3">
          {step !== 'PHONE' && (
             <button onClick={handleBack} className={`mr-2 p-1 rounded-full ${isDarkMode ? 'hover:bg-white/10' : 'hover:bg-black/5'}`}>
                <ArrowLeft size={20} className={isDarkMode ? 'text-white' : 'text-slate-900'} />
             </button>
          )}
          {/* Logo Image */}
          <div className="w-10 h-10 bg-white rounded-md flex items-center justify-center shadow-sm overflow-hidden">
             <img 
               src="https://bae-ai-landing-page.vercel.app/assets/bae-logo-BFKDPxMm.png" 
               alt="BAE Logo" 
               className="w-full h-full object-cover"
             />
          </div>
          <div className="flex flex-col">
            <h1 className={`font-bold text-lg leading-tight ${isDarkMode ? 'text-white' : 'text-slate-900'}`}>BAE AI</h1>
            <span className={`text-[10px] font-medium tracking-wide ${isDarkMode ? 'text-blue-200' : 'text-slate-600'}`}>Coupons, Cashback and More</span>
          </div>
        </div>

        <div className="flex items-center gap-4">
          <button 
            onClick={toggleTheme}
            className={`transition-colors p-2 rounded-full ${
              isDarkMode 
                ? 'text-blue-200 hover:text-white hover:bg-white/10' 
                : 'text-slate-600 hover:text-slate-900 hover:bg-black/5'
            }`}
            aria-label="Toggle theme"
          >
            {isDarkMode ? <Sun size={24} /> : <Moon size={24} />}
          </button>
        </div>
      </header>

      {/* Main Content Area */}
      <main className="flex-1 w-full flex items-center justify-center p-4 relative z-10">
        <div className="w-full max-w-5xl transition-all duration-500 ease-in-out flex justify-center">
          {step === 'PHONE' && (
            <EmailLogin 
              initialEmail={userProfile.email} 
              onLoginSuccess={handleLoginComplete} 
            />
          )}

          {step === 'INTERESTS' && (
            <InterestProfile 
              onComplete={handleInterestComplete} 
            />
          )}

          {step === 'LOCATION' && (
            <LocationSetup 
              onNext={handleLocationSubmit}
            />
          )}

          {step === 'BUSINESS_SEARCH' && (
            <BusinessDiscovery 
              onNext={handleBusinessNext}
            />
          )}

          {step === 'SUCCESS' && (
            <SuccessView userProfile={userProfile} />
          )}
        </div>
      </main>
    </div>
  );
};

export default App;
