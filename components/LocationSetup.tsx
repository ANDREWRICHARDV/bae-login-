
import React, { useState } from 'react';

interface LocationSetupProps {
  onNext: (data: { area: string; city: string }) => void;
}

export const LocationSetup: React.FC<LocationSetupProps> = ({ onNext }) => {
  const [area, setArea] = useState('');
  const [city, setCity] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (area && city) {
      onNext({ area, city });
    }
  };

  return (
    <div className="w-full max-w-md bg-white rounded-lg shadow-lg shadow-blue-900/20 border border-gray-100 p-10 flex flex-col items-center">
      
      {/* BAE Logo Image - Centered */}
      <div className="flex justify-center mb-6">
        <img 
            src="https://bae-ai-landing-page.vercel.app/assets/bae-logo-BFKDPxMm.png" 
            alt="BAE Logo" 
            className="h-[60px] w-auto object-contain"
        />
      </div>

      <h2 className="text-xl font-semibold mb-8 w-full text-left text-slate-900">Location details</h2>

      <form onSubmit={handleSubmit} className="w-full space-y-5">
        
        <div>
          <label className="block text-sm font-medium text-slate-700 mb-1">
            Area Name
          </label>
          <input
            type="text"
            value={area}
            onChange={(e) => setArea(e.target.value)}
            className="w-full px-4 py-2.5 bg-white border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-black focus:border-transparent transition-all text-slate-900"
          />
        </div>

        <div>
          <label className="block text-sm font-medium text-slate-700 mb-1">
            City
          </label>
          <input
            type="text"
            value={city}
            onChange={(e) => setCity(e.target.value)}
            className="w-full px-4 py-2.5 bg-white border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-black focus:border-transparent transition-all text-slate-900"
          />
          <p className="mt-2 text-xs text-gray-500">
            This is the region where your recommendations will be based.
          </p>
        </div>

        <button
          type="submit"
          disabled={!area || !city}
          className={`w-full py-2.5 rounded-md font-medium text-white transition-all mt-6 ${
            area && city 
              ? 'bg-black hover:bg-slate-800 active:scale-[0.98]' 
              : 'bg-gray-300 cursor-not-allowed'
          }`}
        >
          Next
        </button>
      </form>
    </div>
  );
};
