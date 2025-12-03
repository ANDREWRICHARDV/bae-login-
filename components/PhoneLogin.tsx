import React, { useState } from 'react';
import { ArrowLeft, Phone } from 'lucide-react';

interface PhoneLoginProps {
  initialPhone: string;
  onSubmit: (phone: string) => void;
}

export const PhoneLogin: React.FC<PhoneLoginProps> = ({ initialPhone, onSubmit }) => {
  const [phone, setPhone] = useState(initialPhone);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (phone.length >= 10) {
      onSubmit(phone);
    }
  };

  return (
    <div className="max-w-md mx-auto bg-white rounded-3xl shadow-xl overflow-hidden p-8 relative min-h-[500px] flex flex-col justify-center">
      <div className="absolute top-6 left-6 cursor-pointer text-slate-500 hover:text-slate-800 transition-colors">
        <ArrowLeft size={24} />
      </div>

      <div className="flex flex-col items-center w-full">
        {/* Centered Logo */}
        <div className="bg-slate-900 text-white px-8 py-3 rounded-xl font-bold text-xl mb-12 tracking-widest shadow-lg shadow-slate-200">
          BAE
        </div>

        <h2 className="text-xl font-bold text-slate-900 mb-2 text-center">
          Enter Your WhatsApp Number
        </h2>
        <p className="text-slate-500 text-sm mb-8 text-center font-medium">
          We'll send you a verification code.
        </p>

        <form onSubmit={handleSubmit} className="w-full">
          <div className="relative mb-8 group">
            <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
              <Phone className="h-5 w-5 text-slate-400 group-focus-within:text-slate-600 transition-colors" />
            </div>
            <div className="absolute inset-y-0 left-12 flex items-center pointer-events-none text-slate-500 font-semibold border-r border-slate-300 pr-3 h-6 my-auto">
              +91
            </div>
            <input
              type="tel"
              value={phone}
              onChange={(e) => setPhone(e.target.value.replace(/\D/g, ''))}
              className="w-full pl-28 pr-4 py-4 bg-blue-50 border border-transparent focus:border-slate-300 rounded-xl focus:outline-none focus:ring-0 transition-all text-slate-900 font-semibold placeholder-slate-400 text-lg"
              placeholder="Enter WhatsApp Number"
              autoFocus
            />
          </div>

          <button
            type="submit"
            className="w-full bg-slate-800 hover:bg-slate-900 text-white font-bold py-4 rounded-xl transition-all duration-300 transform active:scale-[0.98] shadow-xl shadow-slate-200 text-lg"
          >
            Get OTP
          </button>
        </form>

        <p className="mt-8 text-xs text-slate-400 text-center font-medium">
          By proceeding, you agree to <a href="https://linksredirect.com/?cid=233904&source=js&url=https%3A//bae.cx/membership" target="_blank" rel="noopener noreferrer" className="text-blue-600 cursor-pointer hover:underline">Terms & Conditions</a>
        </p>
      </div>
    </div>
  );
};