import React, { useState } from 'react';
import { X, Check, Activity, ShieldCheck, Zap, BarChart2 } from 'lucide-react';

interface GetStartedModalProps {
  onClose: () => void;
}

export const GetStartedModal: React.FC<GetStartedModalProps> = ({ onClose }) => {
  const [email, setEmail] = useState('');
  const [plan, setPlan] = useState<'free' | 'pro' | 'premium'>('free');
  const [isSuccess, setIsSuccess] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email) return;
    setIsSuccess(true);
    setTimeout(() => {
      onClose();
    }, 2000);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/85 backdrop-blur-md">
      <div
        id="get-started-modal"
        className="bg-[#171b26] border border-[#2a2e39] rounded-2xl w-full max-w-lg shadow-2xl overflow-hidden relative"
      >
        <button
          onClick={onClose}
          className="absolute top-4 right-4 p-2 text-[#8d90a2] hover:text-white hover:bg-[#262a35] rounded-full transition-colors cursor-pointer"
        >
          <X className="w-5 h-5" />
        </button>

        <div className="p-6 sm:p-8">
          {/* Header */}
          <div className="flex items-center gap-3 mb-4">
            <div className="w-10 h-10 rounded-xl bg-[#2962ff] flex items-center justify-center text-white shadow-lg shadow-[#2962ff]/30">
              <Activity className="w-6 h-6 stroke-[2.5]" />
            </div>
            <div>
              <h2 className="font-['Hanken_Grotesk'] text-2xl font-bold text-white">Join TradingView</h2>
              <p className="text-xs text-[#8d90a2]">Over 60 million traders worldwide</p>
            </div>
          </div>

          {isSuccess ? (
            <div className="py-8 text-center space-y-3">
              <div className="w-14 h-14 bg-[#089981]/20 text-[#089981] rounded-full flex items-center justify-center mx-auto">
                <Check className="w-8 h-8 stroke-[3]" />
              </div>
              <h3 className="text-lg font-bold text-white">Welcome to TradingView!</h3>
              <p className="text-xs text-[#8d90a2]">
                Your account is ready. Redirecting to your personalized market workspace...
              </p>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-4">
              {/* Plan Options */}
              <div className="grid grid-cols-3 gap-2">
                {[
                  { id: 'free', name: 'Basic Free', tag: '$0/mo' },
                  { id: 'pro', name: 'Trader Pro', tag: '$14.95/mo' },
                  { id: 'premium', name: 'Premium VIP', tag: '$59.95/mo' },
                ].map((p) => (
                  <button
                    key={p.id}
                    type="button"
                    onClick={() => setPlan(p.id as any)}
                    className={`p-2.5 rounded-xl border text-left transition-all cursor-pointer ${
                      plan === p.id
                        ? 'border-[#2962ff] bg-[#2962ff]/10 text-white ring-1 ring-[#2962ff]'
                        : 'border-[#2a2e39] bg-[#1e222d] text-[#8d90a2] hover:text-[#dfe2f2]'
                    }`}
                  >
                    <div className="text-xs font-bold text-[#dfe2f2]">{p.name}</div>
                    <div className="text-[11px] font-mono text-[#2962ff]">{p.tag}</div>
                  </button>
                ))}
              </div>

              {/* Social Login buttons */}
              <div className="space-y-2 pt-2">
                <button
                  type="button"
                  onClick={() => setIsSuccess(true)}
                  className="w-full flex items-center justify-center gap-3 py-2.5 bg-[#1e222d] hover:bg-[#262a35] border border-[#2a2e39] text-xs font-medium text-[#dfe2f2] rounded-xl transition-colors cursor-pointer"
                >
                  <svg className="w-4 h-4" viewBox="0 0 24 24">
                    <path
                      fill="#4285F4"
                      d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"
                    />
                    <path
                      fill="#34A853"
                      d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"
                    />
                    <path
                      fill="#FBBC05"
                      d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.06H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.94l2.85-2.22.81-.63z"
                    />
                    <path
                      fill="#EA4335"
                      d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.06l3.66 2.84c.87-2.6 3.3-4.52 6.16-4.52z"
                    />
                  </svg>
                  Continue with Google
                </button>
              </div>

              <div className="flex items-center gap-3 my-2">
                <div className="flex-1 h-px bg-[#2a2e39]" />
                <span className="text-[11px] uppercase tracking-wider text-[#8d90a2] font-mono">
                  or email
                </span>
                <div className="flex-1 h-px bg-[#2a2e39]" />
              </div>

              {/* Email Input */}
              <div>
                <label className="text-xs text-[#8d90a2] block mb-1">Email address</label>
                <input
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="trader@market.io"
                  className="w-full bg-[#1e222d] border border-[#2a2e39] focus:border-[#2962ff] rounded-xl px-3.5 py-2.5 text-xs sm:text-sm text-white placeholder-[#8d90a2] outline-none"
                />
              </div>

              {/* Submit CTA */}
              <button
                type="submit"
                className="w-full py-3 bg-[#2962ff] hover:brightness-110 active:scale-98 text-white rounded-xl font-semibold text-sm transition-all shadow-lg shadow-[#2962ff]/25 cursor-pointer"
              >
                Create Free Account
              </button>

              <div className="text-center text-[11px] text-[#8d90a2] pt-1">
                By joining, you agree to our Terms of Use and Privacy Policy.
              </div>
            </form>
          )}
        </div>
      </div>
    </div>
  );
};
