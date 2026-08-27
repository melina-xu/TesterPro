import React, { useState } from 'react';
import { X, Upload, Sparkles, TrendingUp, TrendingDown, Minus, Check } from 'lucide-react';
import { CommunityIdea, IdeaDirection } from '../types';

interface CreateIdeaModalProps {
  onClose: () => void;
  onPublish: (idea: Partial<CommunityIdea>) => void;
}

export const CreateIdeaModal: React.FC<CreateIdeaModalProps> = ({ onClose, onPublish }) => {
  const [title, setTitle] = useState('');
  const [symbol, setSymbol] = useState('NVDA');
  const [timeframe, setTimeframe] = useState('1h');
  const [direction, setDirection] = useState<IdeaDirection>('LONG');
  const [description, setDescription] = useState('');
  const [entryPrice, setEntryPrice] = useState('');
  const [targetPrice, setTargetPrice] = useState('');
  const [stopLoss, setStopLoss] = useState('');
  const [tagsInput, setTagsInput] = useState('Breakout, AI, Tech');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!title.trim()) return;

    const tags = tagsInput.split(',').map((t) => t.trim()).filter(Boolean);

    onPublish({
      title: title.trim(),
      symbol: symbol.toUpperCase().trim(),
      timeframe,
      direction,
      description: description.trim(),
      entryPrice: entryPrice ? `$${entryPrice}` : undefined,
      targetPrice: targetPrice ? `$${targetPrice}` : undefined,
      stopLoss: stopLoss ? `$${stopLoss}` : undefined,
      tags,
      chartImage:
        direction === 'LONG'
          ? 'https://lh3.googleusercontent.com/aida-public/AB6AXuAZwQfkywph7RGjPPUbnKDNTtZL2mbBIcLty6Sd4rwgexDIv-IoyLpCWB8-iH_ZksDAv2CA6ZEPANPhGn5kwgu_qss7-4ePyLO40gpvNPpAYPef0MiNj7Etnrnq6rT8xhMQlB2g9SrtTb39xO8ZaZdstwghkSS_fiK6LTvQE2kaxwNkWqM91FEHeXmWKla70z3zeku_664ndSWd-7mBKwKNiOBnXL0U-hoa4RxKfA2xOiFxKDdOZutV'
          : direction === 'SHORT'
          ? 'https://lh3.googleusercontent.com/aida-public/AB6AXuA0kQ86bOQY4_3huqDcAEAizwr65W4snIWti5yv9PSMY2g5fOvkUoAnrldGbAVIk0ia4hU-Jg7BNPf0cuWTeKVv88ITzgXV2350qB4P_GdGBF6EHvV2ca5krk3HM9unOa6px1Qti2f7zmn_4GVEjPflIkj5-9_9umFhdjOgFZAoHxQWLFU9lLtcnKuU4sZZiWmWAjNLV9nkczzu8UlIdaduUQXE0wIvmU4c7cJ9c3cjQMMbbH-VvOcT'
          : 'https://lh3.googleusercontent.com/aida-public/AB6AXuA33Mx1U708F8xjRmp9jLrb4MUAJ_OnOgy3DeH24_FzZyq0858bHGsXVswvv3SI48zl6uE9J3nCgMEb6_LDk0udpTEAI1YCD6Tqb71ux_dt8u668xXF0QYSK-hOVgb4tNhGb5-NFRTDXP8mijY9NBIHsMnT4taYZ9f-jN5Bzu-vw8Z_CijAUocvkIRvNQKnrqdaW5uSaQzoHg159I3pzF0n3vJJ2ELwQMWqEqm6FR83QgAr9LTp84Mg',
      author: {
        name: 'You (Trader)',
        avatar: 'https://lh3.googleusercontent.com/aida/AEtjO1UokoklnIwiW_JZoqopsG5FfjQwzKOJcQwMGYTiS_YdOgQYGjdgvzeORSZq73yDMKupxCj1i-nmlAeV3S_3cUL6gjngub6EvHXXC9fmEtp7-Cyu7lImkLnb_yIZJLKcMfoZWKWc6oxZ4EHVKrSKdFRof_qK6mHodDUlKNzQiobiYEH9Bs_tt9-hyGpPDktjWCBTd7OM4cElpw44669YDDMSv5M3ZhMKLaQHwjTUmlRa2BzjM0LBWd1Tsm8',
        badge: 'PRO',
        followers: '1.2k',
      },
      likes: 1,
      hasLiked: true,
      commentsCount: 0,
      publishedAt: 'Just now',
      comments: [],
    });
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/85 backdrop-blur-md">
      <div
        id="create-idea-modal"
        className="bg-[#171b26] border border-[#2a2e39] rounded-2xl w-full max-w-xl max-h-[90vh] flex flex-col shadow-2xl overflow-hidden"
      >
        <div className="flex items-center justify-between px-6 py-4 border-b border-[#2a2e39] bg-[#1e222d]">
          <h2 className="font-bold text-base sm:text-lg text-white font-['Hanken_Grotesk']">
            Publish Trade Idea
          </h2>
          <button
            onClick={onClose}
            className="p-1.5 text-[#8d90a2] hover:text-white hover:bg-[#262a35] rounded-lg transition-colors cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="flex-1 overflow-y-auto p-6 space-y-4 text-xs sm:text-sm">
          {/* Idea Direction */}
          <div>
            <label className="text-[#8d90a2] block mb-1 font-mono text-xs uppercase">Strategy Bias</label>
            <div className="grid grid-cols-3 gap-2">
              <button
                type="button"
                onClick={() => setDirection('LONG')}
                className={`py-2 rounded-xl font-bold flex items-center justify-center gap-1.5 transition-colors cursor-pointer ${
                  direction === 'LONG'
                    ? 'bg-[#089981] text-white shadow-lg shadow-[#089981]/25'
                    : 'bg-[#1e222d] text-[#089981] border border-[#2a2e39]'
                }`}
              >
                <TrendingUp className="w-4 h-4" /> LONG
              </button>
              <button
                type="button"
                onClick={() => setDirection('SHORT')}
                className={`py-2 rounded-xl font-bold flex items-center justify-center gap-1.5 transition-colors cursor-pointer ${
                  direction === 'SHORT'
                    ? 'bg-[#f23645] text-white shadow-lg shadow-[#f23645]/25'
                    : 'bg-[#1e222d] text-[#f23645] border border-[#2a2e39]'
                }`}
              >
                <TrendingDown className="w-4 h-4" /> SHORT
              </button>
              <button
                type="button"
                onClick={() => setDirection('EDUCATIONAL')}
                className={`py-2 rounded-xl font-bold flex items-center justify-center gap-1.5 transition-colors cursor-pointer ${
                  direction === 'EDUCATIONAL'
                    ? 'bg-[#b2b5be] text-black shadow-lg'
                    : 'bg-[#1e222d] text-[#b2b5be] border border-[#2a2e39]'
                }`}
              >
                <Minus className="w-4 h-4" /> EDUCATIONAL
              </button>
            </div>
          </div>

          {/* Title */}
          <div>
            <label className="text-[#8d90a2] block mb-1 font-mono text-xs uppercase">Idea Headline</label>
            <input
              type="text"
              required
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              placeholder="e.g. NVDA breakout incoming? Key levels to watch"
              className="w-full bg-[#1e222d] border border-[#2a2e39] focus:border-[#2962ff] rounded-xl px-3.5 py-2.5 text-white placeholder-[#8d90a2] outline-none"
            />
          </div>

          {/* Symbol & Timeframe */}
          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="text-[#8d90a2] block mb-1 font-mono text-xs uppercase">Symbol</label>
              <input
                type="text"
                value={symbol}
                onChange={(e) => setSymbol(e.target.value)}
                placeholder="NVDA, BTCUSD, XAUUSD"
                className="w-full bg-[#1e222d] border border-[#2a2e39] focus:border-[#2962ff] rounded-xl px-3.5 py-2 text-white font-mono uppercase outline-none"
              />
            </div>
            <div>
              <label className="text-[#8d90a2] block mb-1 font-mono text-xs uppercase">Timeframe</label>
              <select
                value={timeframe}
                onChange={(e) => setTimeframe(e.target.value)}
                className="w-full bg-[#1e222d] border border-[#2a2e39] focus:border-[#2962ff] rounded-xl px-3.5 py-2 text-white font-mono outline-none cursor-pointer"
              >
                <option value="15m">15m</option>
                <option value="1h">1h</option>
                <option value="4h">4h</option>
                <option value="1D">1D</option>
                <option value="1W">1W</option>
                <option value="TICK">TICK</option>
              </select>
            </div>
          </div>

          {/* Key Levels */}
          <div className="grid grid-cols-3 gap-2">
            <div>
              <label className="text-[#8d90a2] block mb-1 font-mono text-xs">Entry ($)</label>
              <input
                type="text"
                value={entryPrice}
                onChange={(e) => setEntryPrice(e.target.value)}
                placeholder="128.50"
                className="w-full bg-[#1e222d] border border-[#2a2e39] rounded-xl p-2 text-white font-mono text-xs outline-none"
              />
            </div>
            <div>
              <label className="text-[#089981] block mb-1 font-mono text-xs">Target ($)</label>
              <input
                type="text"
                value={targetPrice}
                onChange={(e) => setTargetPrice(e.target.value)}
                placeholder="145.00"
                className="w-full bg-[#1e222d] border border-[#2a2e39] rounded-xl p-2 text-white font-mono text-xs outline-none"
              />
            </div>
            <div>
              <label className="text-[#f23645] block mb-1 font-mono text-xs">Stop Loss ($)</label>
              <input
                type="text"
                value={stopLoss}
                onChange={(e) => setStopLoss(e.target.value)}
                placeholder="122.00"
                className="w-full bg-[#1e222d] border border-[#2a2e39] rounded-xl p-2 text-white font-mono text-xs outline-none"
              />
            </div>
          </div>

          {/* Description */}
          <div>
            <label className="text-[#8d90a2] block mb-1 font-mono text-xs uppercase">Analysis Description</label>
            <textarea
              rows={4}
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              placeholder="Explain your technical rationale, key indicators, catalyst events, and risk parameters..."
              className="w-full bg-[#1e222d] border border-[#2a2e39] focus:border-[#2962ff] rounded-xl p-3 text-white placeholder-[#8d90a2] outline-none"
            />
          </div>

          {/* Tags */}
          <div>
            <label className="text-[#8d90a2] block mb-1 font-mono text-xs uppercase">Tags (comma separated)</label>
            <input
              type="text"
              value={tagsInput}
              onChange={(e) => setTagsInput(e.target.value)}
              className="w-full bg-[#1e222d] border border-[#2a2e39] rounded-xl px-3.5 py-2 text-white font-mono text-xs outline-none"
            />
          </div>

          <button
            type="submit"
            className="w-full py-3 bg-[#2962ff] hover:brightness-110 active:scale-98 text-white font-bold rounded-xl text-sm transition-all shadow-lg shadow-[#2962ff]/25 cursor-pointer mt-4"
          >
            Publish to TradingView Community
          </button>
        </form>
      </div>
    </div>
  );
};
