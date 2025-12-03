
import React, { useEffect, useState } from 'react';
import { UserProfile } from '../types';
import { generateWelcomeMessage } from '../services/geminiService';
import { Check, Loader2, ShoppingBag } from 'lucide-react';

interface SuccessViewProps {
  userProfile: UserProfile;
}

export const SuccessView: React.FC<SuccessViewProps> = ({ userProfile }) => {
  const [message, setMessage] = useState<string>('');
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchMessage = async () => {
      const msg = await generateWelcomeMessage(userProfile);
      setMessage(msg);
      setLoading(false);
    };
    fetchMessage();
  }, [userProfile]);

  return (
    <div className="w-full max-w-md bg-white rounded-lg shadow-lg shadow-blue-900/20 border border-gray-100 p-10 flex flex-col items-center text-center">
      
      {/* BAE Logo Image - Centered */}
      <div className="flex justify-center mb-6">
        <img 
            src="https://bae-ai-landing-page.vercel.app/assets/bae-logo-BFKDPxMm.png" 
            alt="BAE Logo" 
            className="h-[60px] w-auto object-contain"
        />
      </div>
      
      <div className="w-16 h-16 bg-black rounded-full flex items-center justify-center mb-6 text-white">
        <Check size={32} />
      </div>

      <h2 className="text-2xl font-bold text-slate-900 mb-2">You're All Set!</h2>
      
      <div className="bg-gray-50 p-6 rounded-lg border border-gray-100 w-full mb-8 min-h-[80px] flex items-center justify-center">
          {loading ? (
              <div className="flex flex-col items-center text-slate-400 gap-2">
                  <Loader2 className="animate-spin" size={20} />
                  <span className="text-xs">Personalizing...</span>
              </div>
          ) : (
              <p className="text-slate-600 text-sm font-medium">
                  "{message}"
              </p>
          )}
      </div>

      <div className="w-full bg-black text-white p-4 rounded-lg flex items-center justify-between mb-6 shadow-sm">
           <div className="text-left">
              <p className="text-[10px] text-gray-400 uppercase font-bold tracking-wider">Your Profile</p>
              <p className="font-semibold text-sm">{userProfile.name}</p>
           </div>
           <div className="h-8 w-8 bg-white/20 rounded-full flex items-center justify-center">
              <span className="font-bold text-white text-xs">{userProfile.interests.length}</span>
           </div>
      </div>

      <button className="w-full bg-slate-900 hover:bg-black text-white font-medium py-3 rounded-md transition-all flex items-center justify-center gap-2 group">
        <ShoppingBag size={18} />
        Start Shopping
      </button>
    </div>
  );
};
