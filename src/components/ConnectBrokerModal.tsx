import React, { useState } from 'react';
import { X, ShieldCheck, Lock, CheckCircle2, ArrowRight, Zap, RefreshCw } from 'lucide-react';

interface ConnectBrokerModalProps {
  brokerName: string;
  onClose: () => void;
}

export const ConnectBrokerModal: React.FC<ConnectBrokerModalProps> = ({ brokerName, onClose }) => {
  const [accountType, setAccountType] = useState<'demo' | 'live'>('demo');
  const [accountId, setAccountId] = useState('TV-DEMO-98241');
  const [apiKey, setApiKey] = useState('pk_live_dma_90842781a94f');
  const [isConnecting, setIsConnecting] = useState(false);
  const [isConnected, setIsConnected] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsConnecting(true);
    setTimeout(() => {
      setIsConnecting(false);
      setIsConnected(true);
      setTimeout(() => {
        onClose();
      }, 1600);
    }, 1200);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/85 backdrop-blur-md">
      <div className="bg-[#171b26] border border-[#2a2e39] rounded-2xl w-full max-w-md p-6 relative shadow-2xl">
        <button
          onClick={onClose}
          className="absolute top-4 right-4 text-[#8d90a2] hover:text-white p-1 rounded-lg"
        >
          <X className="w-5 h-5" />
        </button>

        {isConnected ? (
          <div className="text-center py-8 space-y-4">
            <div className="w-14 h-14 bg-[#089981]/20 text-[#089981] rounded-2xl flex items-center justify-center mx-auto">
              <CheckCircle2 className="w-8 h-8" />
            </div>
            <h3 className="text-xl font-bold text-white font-['Hanken_Grotesk']">
              Broker Connected!
            </h3>
            <p className="text-xs text-[#8d90a2] font-mono">
              Synchronized with {brokerName}. Live order routing and bracket management are active.
            </p>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="space-y-4">
            <div className="flex items-center gap-2 mb-1">
              <div className="p-2 rounded-xl bg-[#2962ff]/15 text-[#2962ff]">
                <ShieldCheck className="w-5 h-5" />
              </div>
              <div>
                <h3 className="text-lg font-bold text-white font-['Hanken_Grotesk']">
                  Connect {brokerName}
                </h3>
                <p className="text-xs text-[#8d90a2] font-mono">Secure OAuth 2.0 / DMA Gateway</p>
              </div>
            </div>

            {/* Account Type Selector */}
            <div className="grid grid-cols-2 gap-2 bg-[#131722] p-1 rounded-xl border border-[#2a2e39]">
              <button
                type="button"
                onClick={() => setAccountType('demo')}
                className={`py-1.5 text-xs font-mono rounded-lg transition-colors ${
                  accountType === 'demo'
                    ? 'bg-[#2962ff] text-white font-bold'
                    : 'text-[#8d90a2] hover:text-white'
                }`}
              >
                Paper Demo ($100k)
              </button>
              <button
                type="button"
                onClick={() => setAccountType('live')}
                className={`py-1.5 text-xs font-mono rounded-lg transition-colors ${
                  accountType === 'live'
                    ? 'bg-[#2962ff] text-white font-bold'
                    : 'text-[#8d90a2] hover:text-white'
                }`}
              >
                Live Account
              </button>
            </div>

            <div>
              <label className="text-xs text-[#8d90a2] block mb-1 font-mono">
                Account ID / Login
              </label>
              <input
                type="text"
                value={accountId}
                onChange={(e) => setAccountId(e.target.value)}
                required
                className="w-full bg-[#131722] border border-[#2a2e39] rounded-xl p-2.5 text-xs text-white font-mono outline-none focus:border-[#2962ff]"
              />
            </div>

            <div>
              <label className="text-xs text-[#8d90a2] block mb-1 font-mono">
                API Read & Trade Key
              </label>
              <input
                type="password"
                value={apiKey}
                onChange={(e) => setApiKey(e.target.value)}
                required
                className="w-full bg-[#131722] border border-[#2a2e39] rounded-xl p-2.5 text-xs text-white font-mono outline-none focus:border-[#2962ff]"
              />
            </div>

            <div className="p-3 bg-[#131722] border border-[#2a2e39] rounded-xl text-[11px] text-[#8d90a2] space-y-1 font-mono">
              <div className="flex items-center gap-1.5 text-[#089981]">
                <Lock className="w-3.5 h-3.5" /> 256-bit TLS Institutional Encryption
              </div>
              <div>Withdrawal permissions are strictly disabled by default.</div>
            </div>

            <button
              type="submit"
              disabled={isConnecting}
              className="w-full py-3 bg-[#2962ff] hover:brightness-110 text-white rounded-xl font-bold text-xs font-mono uppercase tracking-wider flex items-center justify-center gap-2 transition-all cursor-pointer shadow-lg shadow-[#2962ff]/25"
            >
              {isConnecting ? (
                <>
                  <RefreshCw className="w-4 h-4 animate-spin" /> Authorizing Gateway...
                </>
              ) : (
                <>
                  Authorize Connection <ArrowRight className="w-4 h-4" />
                </>
              )}
            </button>
          </form>
        )}
      </div>
    </div>
  );
};
