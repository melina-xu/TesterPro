import React, { useState } from 'react';
import {
  ShieldCheck,
  Zap,
  CheckCircle,
  ExternalLink,
  Lock,
  ArrowRight,
  Sparkles,
  Award,
  Wallet,
  Activity,
  Layers,
} from 'lucide-react';

interface ProBrokersViewProps {
  onOpenConnectModal: (brokerName: string) => void;
}

export const ProBrokersView: React.FC<ProBrokersViewProps> = ({ onOpenConnectModal }) => {
  const [selectedCategory, setSelectedCategory] = useState<string>('all');

  const brokers = [
    {
      id: 'ibkr',
      name: 'Interactive Brokers',
      logo: 'IBKR',
      category: 'stocks',
      rating: '4.9/5',
      reviews: '28,400',
      spread: 'From 0.0 pips',
      executionSpeed: '22ms avg',
      badge: 'Official Premier Partner',
      badgeColor: 'text-[#2962ff] bg-[#2962ff]/10 border-[#2962ff]/30',
      assets: 'Stocks, Options, Futures, Bonds, Forex',
      minDeposit: '$0',
      description:
        'Direct DMA market routing to 150+ global exchanges with sub-millisecond execution and Tier-1 liquidity.',
    },
    {
      id: 'oanda',
      name: 'OANDA',
      logo: 'OANDA',
      category: 'forex',
      rating: '4.8/5',
      reviews: '19,100',
      spread: 'EUR/USD from 0.8 pips',
      executionSpeed: '12ms avg',
      badge: 'Best FX Spreads',
      badgeColor: 'text-[#089981] bg-[#089981]/10 border-[#089981]/30',
      assets: 'Forex, Indices, Gold, Commodities',
      minDeposit: '$0',
      description:
        'Award-winning forex execution with tight spreads, API connectivity, and zero requotes on major pairs.',
    },
    {
      id: 'binance',
      name: 'Binance & Bybit',
      logo: 'CRYPTO',
      category: 'crypto',
      rating: '4.9/5',
      reviews: '42,900',
      spread: '0.02% Maker / 0.04% Taker',
      executionSpeed: '5ms avg',
      badge: 'Deepest Spot & Perps Depth',
      badgeColor: 'text-[#f59e0b] bg-[#f59e0b]/10 border-[#f59e0b]/30',
      assets: 'BTC, ETH, Altcoins, USDT Perps, Options',
      minDeposit: '$10',
      description:
        'Connect via read/trade API keys to execute high-frequency crypto orders directly from TradingView charts.',
    },
    {
      id: 'tradovate',
      name: 'Tradovate',
      logo: 'FUTURES',
      category: 'futures',
      rating: '4.7/5',
      reviews: '12,300',
      spread: 'ES / NQ margins from $50',
      executionSpeed: '8ms avg',
      badge: 'Futures Dedicated',
      badgeColor: 'text-[#a855f7] bg-[#a855f7]/10 border-[#a855f7]/30',
      assets: 'CME, E-mini S&P, Micro Bitcoin, Crude Oil',
      minDeposit: '$250',
      description:
        'Cloud-native futures broker built specifically for fast bracket orders, trailing stops, and volume delta trading.',
    },
    {
      id: 'paper',
      name: 'TradingView Paper Trading',
      logo: 'SIMULATOR',
      category: 'paper',
      rating: '5.0/5',
      reviews: '1.2M traders',
      spread: 'Zero latency virtual matching',
      executionSpeed: 'Instant',
      badge: '100% Free Practice Balance',
      badgeColor: 'text-[#089981] bg-[#089981]/10 border-[#089981]/30',
      assets: 'All 10,000+ Global Markets & Tickers',
      minDeposit: '$100,000 Virtual',
      description:
        'Practice and hone strategies in realistic real-time conditions with $100,000 in simulated purchasing power.',
    },
  ];

  const filteredBrokers = brokers.filter(
    (b) => selectedCategory === 'all' || b.category === selectedCategory
  );

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      {/* Header */}
      <div className="text-center max-w-3xl mx-auto mb-10">
        <div className="inline-flex items-center gap-1.5 px-3 py-1 bg-[#2962ff]/15 text-[#2962ff] border border-[#2962ff]/30 rounded-full text-xs font-mono mb-3">
          <ShieldCheck className="w-3.5 h-3.5" /> Direct Brokerage Execution
        </div>
        <h1 className="font-['Hanken_Grotesk'] text-3xl sm:text-4xl font-bold text-white tracking-tight mb-3">
          Trade Directly From TradingView Charts
        </h1>
        <p className="text-sm text-[#8d90a2] leading-relaxed">
          Link your live or demo brokerage accounts in seconds. Execute orders, manage bracket take-profit / stop-loss levels, and audit execution with institutional speed.
        </p>
      </div>

      {/* Filter Tabs */}
      <div className="flex justify-center gap-2 mb-8 overflow-x-auto pb-2">
        {[
          { id: 'all', label: 'All Brokers' },
          { id: 'stocks', label: 'Stocks & Equities' },
          { id: 'crypto', label: 'Crypto & Perps' },
          { id: 'forex', label: 'Forex & FX' },
          { id: 'futures', label: 'Futures & CME' },
          { id: 'paper', label: 'Paper Trading' },
        ].map((tab) => (
          <button
            key={tab.id}
            onClick={() => setSelectedCategory(tab.id)}
            className={`px-4 py-2 rounded-xl text-xs font-mono transition-all cursor-pointer ${
              selectedCategory === tab.id
                ? 'bg-[#2962ff] text-white font-bold shadow-lg shadow-[#2962ff]/25'
                : 'bg-[#171b26] text-[#8d90a2] hover:text-white border border-[#2a2e39]'
            }`}
          >
            {tab.label}
          </button>
        ))}
      </div>

      {/* Broker Cards Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredBrokers.map((broker) => (
          <div
            key={broker.id}
            className="bg-[#171b26] border border-[#2a2e39] hover:border-[#2962ff]/50 rounded-2xl p-6 flex flex-col justify-between transition-all duration-300 hover:shadow-2xl hover:shadow-[#2962ff]/5 group"
          >
            <div>
              {/* Top Row */}
              <div className="flex items-center justify-between mb-4">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-xl bg-[#1e222d] border border-[#2a2e39] flex items-center justify-center font-bold text-xs text-[#dfe2f2] font-mono group-hover:border-[#2962ff] transition-colors">
                    {broker.logo}
                  </div>
                  <div>
                    <h3 className="font-bold text-white text-base font-['Hanken_Grotesk']">
                      {broker.name}
                    </h3>
                    <div className="text-xs text-[#8d90a2] font-mono">
                      ⭐ {broker.rating} ({broker.reviews})
                    </div>
                  </div>
                </div>

                <span
                  className={`text-[10px] font-bold px-2 py-0.5 rounded border font-mono ${broker.badgeColor}`}
                >
                  {broker.badge}
                </span>
              </div>

              {/* Description */}
              <p className="text-xs text-[#8d90a2] leading-relaxed mb-4">
                {broker.description}
              </p>

              {/* Specs Box */}
              <div className="bg-[#131722] rounded-xl p-3 border border-[#2a2e39] text-xs font-mono space-y-1.5 mb-6">
                <div className="flex justify-between">
                  <span className="text-[#8d90a2]">Available Assets:</span>
                  <span className="text-white text-[11px] truncate max-w-[170px]">{broker.assets}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-[#8d90a2]">Pricing / Spread:</span>
                  <span className="text-[#089981] font-semibold">{broker.spread}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-[#8d90a2]">Execution Latency:</span>
                  <span className="text-[#dfe2f2]">{broker.executionSpeed}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-[#8d90a2]">Min. Account:</span>
                  <span className="text-white font-bold">{broker.minDeposit}</span>
                </div>
              </div>
            </div>

            {/* Action CTA */}
            <button
              onClick={() => onOpenConnectModal(broker.name)}
              className="w-full py-3 bg-[#2962ff] hover:brightness-110 active:scale-98 text-white rounded-xl font-bold text-xs font-mono uppercase tracking-wider flex items-center justify-center gap-2 transition-all shadow-lg shadow-[#2962ff]/20 cursor-pointer"
            >
              Connect {broker.name} <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        ))}
      </div>
    </div>
  );
};
