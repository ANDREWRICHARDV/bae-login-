import React, { useState, useRef, useEffect } from 'react';
import { ArrowLeft } from 'lucide-react';

interface OtpVerificationProps {
  email: string;
  onVerify: () => void;
  onBack: () => void;
}

export const OtpVerification: React.FC<OtpVerificationProps> = ({ email, onVerify, onBack }) => {
  const [otp, setOtp] = useState(['', '', '', '']);
  const inputRefs = useRef<(HTMLInputElement | null)[]>([]);

  useEffect(() => {
    if (inputRefs.current[0]) {
      inputRefs.current[0].focus();
    }
  }, []);

  const handleChange = (index: number, value: string) => {
    if (isNaN(Number(value))) return;

    const newOtp = [...otp];
    newOtp[index] = value.substring(value.length - 1);
    setOtp(newOtp);

    if (value && index < 3) {
      inputRefs.current[index + 1]?.focus();
    }
  };

  const handleKeyDown = (index: number, e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'Backspace' && !otp[index] && index > 0) {
      inputRefs.current[index - 1]?.focus();
    }
  };

  const isComplete = otp.every(digit => digit !== '');

  const handleVerify = (e: React.FormEvent) => {
    e.preventDefault();
    if (isComplete) {
      onVerify();
    }
  };

  return (
    <div className="w-full max-w-md bg-white rounded-lg shadow-sm border border-gray-100 p-10 flex flex-col items-center relative">
      <div 
        onClick={onBack}
        className="absolute top-8 left-8 cursor-pointer text-gray-400 hover:text-black transition-colors"
      >
        <ArrowLeft size={20} />
      </div>

      <div className="bg-black text-white px-4 py-2 rounded-md font-bold text-xl mb-8 tracking-widest">
        BAE
      </div>

      <h2 className="text-xl font-semibold mb-6 text-center">
        Check your email
      </h2>
      
      <div className="w-full mb-6">
        <label className="block text-sm font-medium text-slate-700 mb-1">Email</label>
        <div className="w-full px-4 py-2.5 bg-gray-50 border border-gray-200 rounded-md text-slate-500 text-sm">
            {email}
        </div>
      </div>

      <form onSubmit={handleVerify} className="w-full">
        <div className="flex justify-center gap-3 mb-8">
          {otp.map((digit, idx) => (
            <input
              key={idx}
              ref={(el) => { inputRefs.current[idx] = el; }}
              type="text"
              inputMode="numeric"
              value={digit}
              onChange={(e) => handleChange(idx, e.target.value)}
              onKeyDown={(e) => handleKeyDown(idx, e)}
              className={`w-14 h-14 text-center text-2xl font-bold bg-white border rounded-md focus:outline-none focus:ring-2 focus:ring-black transition-all ${
                digit 
                  ? 'border-black text-black' 
                  : 'border-gray-300 text-gray-400'
              }`}
              maxLength={1}
            />
          ))}
        </div>

        <button
          type="submit"
          disabled={!isComplete}
          className={`w-full font-medium py-2.5 rounded-md transition-all duration-300 transform ${
            isComplete 
              ? 'bg-black hover:bg-slate-800 text-white active:scale-[0.98]' 
              : 'bg-gray-200 text-gray-400 cursor-not-allowed'
          }`}
        >
          Verify Code
        </button>
      </form>

      <div className="mt-6 text-center">
        <button className="text-sm text-slate-600 hover:text-black underline font-medium transition-colors">
            Resend Code
        </button>
      </div>
    </div>
  );
};