
import React, { useState } from 'react';
import { Shirt, Monitor, Home, Utensils, Dumbbell, BookOpen, ChevronDown } from 'lucide-react';
import { UserProfile, INTEREST_OPTIONS } from '../types';

interface InterestProfileProps {
  onComplete: (data: Partial<UserProfile>) => void;
}

export const InterestProfile: React.FC<InterestProfileProps> = ({ onComplete }) => {
  const [formData, setFormData] = useState({
    name: '',
    age: '',
    gender: '',
  });
  const [selectedInterests, setSelectedInterests] = useState<string[]>([]);

  const toggleInterest = (id: string) => {
    setSelectedInterests(prev => 
      prev.includes(id) 
        ? prev.filter(item => item !== id) 
        : [...prev, id]
    );
  };

  const isFormValid = formData.name && formData.age && formData.gender && selectedInterests.length > 0;

  const handleSubmit = () => {
    if (isFormValid) {
      onComplete({
        ...formData,
        interests: selectedInterests
      });
    }
  };

  const handleSkip = () => {
    onComplete({});
  };

  const getIcon = (iconName: string) => {
    switch(iconName) {
      case 'shirt': return <Shirt className="w-5 h-5 mb-1" />;
      case 'monitor': return <Monitor className="w-5 h-5 mb-1" />;
      case 'home': return <Home className="w-5 h-5 mb-1" />;
      case 'utensils': return <Utensils className="w-5 h-5 mb-1" />;
      case 'dumbbell': return <Dumbbell className="w-5 h-5 mb-1" />;
      case 'book-open': return <BookOpen className="w-5 h-5 mb-1" />;
      default: return null;
    }
  };

  return (
    <div className="w-full max-w-4xl bg-white rounded-lg shadow-lg shadow-blue-900/20 border border-gray-100 overflow-hidden flex flex-col md:flex-row min-h-[500px]">
      {/* Left Panel - Minimal Info */}
      <div className="w-full md:w-1/3 bg-gradient-to-br from-gray-900 to-black text-white p-8 flex flex-col justify-between border-r border-gray-100 relative">
         {/* Logo inside panel */}
         <div className="mb-6">
            <img 
               src="https://bae-ai-landing-page.vercel.app/assets/bae-logo-BFKDPxMm.png" 
               alt="BAE Logo" 
               className="h-[60px] w-auto bg-white rounded-md p-1"
            />
         </div>

        <div>
          <h2 className="text-2xl font-semibold mb-3 text-white">Your Profile</h2>
          <p className="text-slate-400 text-sm leading-relaxed">
            Tell us about yourself so we can personalize your experience.
          </p>
        </div>

        <div className="mt-8">
          <div className="flex justify-between text-xs font-bold tracking-widest text-slate-500 mb-2">
            <span>STEP 1 OF 3</span>
            <span 
              onClick={handleSkip}
              className="cursor-pointer hover:text-white transition-colors"
            >
              SKIP
            </span>
          </div>
          <div className="h-1 w-full bg-gray-800 rounded-full overflow-hidden">
            <div className="h-full bg-white w-1/3 rounded-full"></div>
          </div>
        </div>
      </div>

      {/* Right Panel - Form */}
      <div className="w-full md:w-2/3 p-8 md:p-12 bg-white flex flex-col justify-center">
        
        <div className="grid grid-cols-2 gap-4 mb-5">
          <div>
            <label className="block text-sm font-medium text-slate-700 mb-1">
              Name
            </label>
            <input
              type="text"
              value={formData.name}
              onChange={(e) => setFormData({...formData, name: e.target.value})}
              className="w-full px-4 py-2 bg-white border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-black focus:border-transparent transition-all text-slate-900"
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-slate-700 mb-1">
              Age
            </label>
            <input
              type="number"
              value={formData.age}
              onChange={(e) => setFormData({...formData, age: e.target.value})}
              className="w-full px-4 py-2 bg-white border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-black focus:border-transparent transition-all text-slate-900"
            />
          </div>
        </div>

        <div className="mb-6">
          <label className="block text-sm font-medium text-slate-700 mb-1">
            Gender
          </label>
          <div className="relative">
            <select
              value={formData.gender}
              onChange={(e) => setFormData({...formData, gender: e.target.value})}
              className={`w-full px-4 py-2 bg-white border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-black focus:border-transparent transition-all appearance-none cursor-pointer ${formData.gender ? 'text-slate-900' : 'text-slate-500'}`}
            >
              <option value="" disabled>Select Gender</option>
              <option value="Male">Male</option>
              <option value="Female">Female</option>
              <option value="Other">Other</option>
              <option value="Prefer not to say">Prefer not to say</option>
            </select>
            <ChevronDown className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-400 pointer-events-none w-4 h-4" />
          </div>
        </div>

        <div className="mb-8">
          <label className="block text-sm font-medium text-slate-700 mb-3">
            Your Interests
          </label>
          <div className="grid grid-cols-3 md:grid-cols-6 gap-2">
            {INTEREST_OPTIONS.map((interest) => {
              const isSelected = selectedInterests.includes(interest.id);
              return (
                <button
                  key={interest.id}
                  onClick={() => toggleInterest(interest.id)}
                  className={`flex flex-col items-center justify-center py-3 px-1 rounded-md border transition-all duration-200 ${
                    isSelected
                      ? 'border-black bg-black text-white shadow-sm'
                      : 'border-gray-200 text-slate-500 hover:border-gray-300 hover:bg-gray-50'
                  }`}
                >
                  <div className={`${isSelected ? 'text-white' : 'text-slate-400'}`}>
                    {getIcon(interest.icon)}
                  </div>
                  <span className="text-[10px] font-medium whitespace-nowrap">{interest.label}</span>
                </button>
              );
            })}
          </div>
        </div>

        <button
          onClick={handleSubmit}
          disabled={!isFormValid}
          className={`w-full py-2.5 rounded-md font-medium text-white transition-all ${
            isFormValid
              ? 'bg-black hover:bg-slate-800 active:scale-[0.98]'
              : 'bg-gray-200 text-gray-400 cursor-not-allowed'
          }`}
        >
          Finish Setup
        </button>
      </div>
    </div>
  );
};
