
import React, { useState } from 'react';
import { Search, Building2 } from 'lucide-react';

interface BusinessDiscoveryProps {
  onNext: () => void;
}

export const BusinessDiscovery: React.FC<BusinessDiscoveryProps> = ({ onNext }) => {
  const [searchTerm, setSearchTerm] = useState('');

  return (
    <div className="w-full max-w-2xl bg-white rounded-lg shadow-lg shadow-blue-900/20 border border-gray-100 p-10 flex flex-col items-center">
      
      {/* BAE Logo Image - Centered */}
      <div className="flex justify-center mb-6">
        <img 
            src="https://bae-ai-landing-page.vercel.app/assets/bae-logo-BFKDPxMm.png" 
            alt="BAE Logo" 
            className="h-[60px] w-auto object-contain"
        />
      </div>

      <h2 className="text-xl font-semibold text-slate-900 mb-2 text-center">
        Discover Local Businesses
      </h2>
      <p className="text-slate-500 text-sm text-center mb-8 max-w-md">
        Select businesses you're interested in to get personalized offers
      </p>

      {/* Search Bar */}
      <div className="w-full max-w-md relative mb-8 group">
        <div className="relative">
            <input
            type="text"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            placeholder="Search for businesses..."
            className="w-full pl-4 pr-10 py-2.5 bg-white border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-black focus:border-transparent transition-all text-slate-900 placeholder-gray-400"
            />
            <Search className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 w-4 h-4" />
        </div>
      </div>

      {/* Empty State */}
      <div className="w-full max-w-md bg-gray-50 border border-gray-100 rounded-lg p-8 flex flex-col items-center justify-center text-center mb-8">
        <div className="w-12 h-12 bg-white border border-gray-200 rounded-full flex items-center justify-center mb-3 text-gray-400">
            <Building2 size={20} />
        </div>
        <h3 className="text-slate-900 font-semibold text-sm mb-1">No businesses found</h3>
        <p className="text-slate-500 text-xs max-w-xs leading-relaxed">
            We couldn't find any businesses in your area.
        </p>
      </div>

      <button
        onClick={onNext}
        className="px-8 py-2.5 bg-black hover:bg-slate-800 text-white font-medium rounded-md transition-all transform active:scale-[0.98]"
      >
        View Coupons
      </button>
    </div>
  );
};
