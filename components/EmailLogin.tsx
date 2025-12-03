
import React, { useState, useRef, useEffect } from 'react';
import { Facebook } from 'lucide-react';

interface EmailLoginProps {
  initialEmail: string;
  onLoginSuccess: (email: string) => void;
}

export const EmailLogin: React.FC<EmailLoginProps> = ({ initialEmail, onLoginSuccess }) => {
  const [email, setEmail] = useState(initialEmail);
  const [isOtpSent, setIsOtpSent] = useState(false);
  const [otp, setOtp] = useState(['', '', '', '']);
  const inputRefs = useRef<(HTMLInputElement | null)[]>([]);

  // Focus OTP input when OTP mode is activated
  useEffect(() => {
    if (isOtpSent && inputRefs.current[0]) {
      inputRefs.current[0].focus();
    }
  }, [isOtpSent]);

  const handleEmailSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (email && email.includes('@')) {
      setIsOtpSent(true);
    }
  };

  const handleOtpChange = (index: number, value: string) => {
    if (isNaN(Number(value))) return;

    const newOtp = [...otp];
    newOtp[index] = value.substring(value.length - 1);
    setOtp(newOtp);

    if (value && index < 3) {
      inputRefs.current[index + 1]?.focus();
    }
  };

  const handleOtpKeyDown = (index: number, e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'Backspace' && !otp[index] && index > 0) {
      inputRefs.current[index - 1]?.focus();
    }
  };

  const isOtpComplete = otp.every(digit => digit !== '');

  const handleVerify = (e: React.FormEvent) => {
    e.preventDefault();
    if (isOtpComplete) {
      onLoginSuccess(email);
    }
  };

  const handleEditEmail = () => {
    setIsOtpSent(false);
    setOtp(['', '', '', '']);
  };

  const GoogleIcon = () => (
    <svg className="w-5 h-5" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
      <path d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" fill="#4285F4" />
      <path d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" fill="#34A853" />
      <path d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.84z" fill="#FBBC05" />
      <path d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" fill="#EA4335" />
    </svg>
  );

  const XIcon = () => (
    <svg className="w-5 h-5" viewBox="0 0 24 24" fill="currentColor" xmlns="http://www.w3.org/2000/svg">
        <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
    </svg>
  );

  return (
    <div className="w-full max-w-[420px] bg-white rounded-xl shadow-lg shadow-blue-900/20 border border-gray-100 p-8 flex flex-col">
      
      {/* BAE Logo Image - Centered */}
      <div className="flex justify-center mb-6">
        <img 
            src="https://bae-ai-landing-page.vercel.app/assets/bae-logo-BFKDPxMm.png" 
            alt="BAE Logo" 
            className="h-[60px] w-auto object-contain"
        />
      </div>

      <h2 className="text-2xl font-semibold mb-6 text-slate-900 text-left">
        Sign in
      </h2>

      <form onSubmit={isOtpSent ? handleVerify : handleEmailSubmit} className="w-full space-y-5">
        
        {/* Email Input Section */}
        <div>
            {isOtpSent ? (
               <div className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-lg text-slate-500 text-sm mb-4 flex justify-between items-center">
                  <span>{email}</span>
                  <button 
                    type="button" 
                    onClick={handleEditEmail}
                    className="text-xs text-blue-600 font-medium hover:underline"
                  >
                    Change
                  </button>
               </div>
            ) : (
              <div>
                 <label className="block text-sm font-medium text-slate-700 mb-2">Enter your email</label>
                 <input
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="Enter your email"
                    className="w-full px-3 py-2.5 bg-white border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-black focus:border-black transition-all text-slate-900 placeholder-slate-400"
                    required
                  />
              </div>
            )}
        </div>

        {/* OTP Section */}
        {isOtpSent && (
          <div className="animate-in fade-in slide-in-from-top-4 duration-300">
            <label className="block text-sm font-medium text-slate-700 mb-2">Enter verification code</label>
            <div className="flex justify-center gap-2 mb-2">
              {otp.map((digit, idx) => (
                <input
                  key={idx}
                  ref={(el) => { inputRefs.current[idx] = el; }}
                  type="text"
                  inputMode="numeric"
                  value={digit}
                  onChange={(e) => handleOtpChange(idx, e.target.value)}
                  onKeyDown={(e) => handleOtpKeyDown(idx, e)}
                  className={`w-12 h-12 text-center text-xl font-bold bg-white border rounded-lg focus:outline-none focus:ring-2 focus:ring-black transition-all ${
                    digit 
                      ? 'border-black text-black' 
                      : 'border-gray-300 text-gray-400'
                  }`}
                  maxLength={1}
                />
              ))}
            </div>
            <p className="text-xs text-slate-500 text-right">
              Did not receive code? <button type="button" className="text-slate-800 font-medium hover:underline">Resend</button>
            </p>
          </div>
        )}

        {/* Continue Button */}
        <button
          type="submit"
          className="w-full bg-black hover:bg-slate-800 text-white font-medium py-3 rounded-lg transition-all duration-300 transform active:scale-[0.98]"
        >
          {isOtpSent ? 'Verify Code' : 'Continue'}
        </button>
      </form>

      {!isOtpSent && (
        <>
            <div className="relative w-full flex items-center justify-center my-6">
                <div className="absolute inset-0 flex items-center">
                <div className="w-full border-t border-gray-200"></div>
                </div>
                <div className="relative bg-white px-4 text-sm text-slate-500">Or</div>
            </div>

            <div className="grid grid-cols-3 gap-3 mb-8">
                <button className="flex items-center justify-center bg-gray-50 hover:bg-gray-100 border border-gray-200 rounded-lg py-2.5 transition-all">
                    <Facebook className="text-[#1877F2] w-5 h-5 fill-current" />
                </button>
                <button className="flex items-center justify-center bg-gray-50 hover:bg-gray-100 border border-gray-200 rounded-lg py-2.5 transition-all">
                    <GoogleIcon />
                </button>
                <button className="flex items-center justify-center bg-gray-50 hover:bg-gray-100 border border-gray-200 rounded-lg py-2.5 transition-all text-black">
                    <XIcon />
                </button>
            </div>

            <div className="text-center">
                <p className="text-sm text-slate-600">
                    No account? <button type="button" className="font-semibold text-slate-900 hover:underline">Sign up</button>
                </p>
            </div>
        </>
      )}
    </div>
  );
};
