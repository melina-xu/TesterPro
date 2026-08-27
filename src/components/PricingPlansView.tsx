import React, { useState } from 'react';
import {
  Check,
  Zap,
  ShieldCheck,
  BarChart2,
  Crown,
  Sparkles,
  ArrowRight,
  TrendingUp,
  Cpu,
  Layers,
} from 'lucide-react';

interface PricingPlansViewProps {
  onSelectPlan: (planName: string) => void;
}

export const PricingPlansView: React.FC<PricingPlansViewProps> = ({ onSelectPlan }) => {
  const [billingCycle, setBillingCycle] = useState<'annual' | 'monthly'>('annual');

  const plans = [
    {
      id: 'free',
      name: 'Basic Free',
      badge: 'Starter',
      priceAnnual: '$0',
      priceMonthly: '$0',
      period: 'forever',
      description: 'Essential charting, community ideas, and basic real-time market data.',
      buttonText: 'Current Plan',
      isPopular: false,
      features: [
        '1 chart per tab layout',
        '3 indicators per chart',
        'Standard bar & candle types',
        'Community trade ideas feed',
        'Basic price alerts (1 active)',
        'Standard 10-second data updates',
      ],
    },
    {
      id: 'pro',
      name: 'Trader Pro',
      badge: 'Most Popular',
      priceAnnual: '$12.95',
      priceMonthly: '$14.95',
      period: 'per month',
      description: 'For serious retail traders needing advanced multi-chart layouts and rapid alerts.',
      buttonText: 'Start 30-Day Free Trial',
      isPopular: true,
      features: [
        '5 indicators per chart',
        '2 charts in one window',
        '20 server-side price alerts',
        'Ad-free experience',
        'Custom volume profile indicators',
        'Extended trading hours data',
        'Multi-monitor desktop app sync',
      ],
    },
    {
      id: 'premium',
      name: 'VIP Premium',
      badge: 'Institutional Grade',
      priceAnnual: '$49.95',
      priceMonthly: '$59.95',
      period: 'per month',
      description: 'Maximum precision with tick-by-tick data, 25 indicators, and deep historical bars.',
      buttonText: 'Upgrade to VIP Premium',
      isPopular: false,
      features: [
        '25 indicators per chart',
        '8 charts in one window layout',
        '400 server-side price alerts',
        'Tick-by-tick real-time data feeds',
        'Second-based bar intervals (1s, 5s)',
        '20,000 historical bars lookback',
        'Priority 24/7 dedicated support',
        'Full Pine Script™ deep backtesting',
      ],
    },
  ];

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      {/* Header */}
      <div className="text-center max-w-3xl mx-auto mb-10">
        <div className="inline-flex items-center gap-1.5 px-3 py-1 bg-[#2962ff]/15 text-[#2962ff] border border-[#2962ff]/30 rounded-full text-xs font-mono mb-3">
          <Crown className="w-3.5 h-3.5" /> TradingView Pro Memberships
        </div>
        <h1 className="font-['Hanken_Grotesk'] text-3xl sm:text-4xl lg:text-5xl font-bold text-white tracking-tight mb-3">
          Supercharge Your Trading Edge
        </h1>
        <p className="text-sm text-[#8d90a2] leading-relaxed">
          Unlock institutional indicators, sub-second data streaming, multi-chart synchronization, and unrestricted alerts.
        </p>

        {/* Annual / Monthly Toggle */}
        <div className="flex items-center justify-center gap-3 mt-6">
          <div className="bg-[#171b26] border border-[#2a2e39] p-1 rounded-xl flex items-center">
            <button
              onClick={() => setBillingCycle('annual')}
              className={`px-4 py-1.5 rounded-lg text-xs font-mono transition-all cursor-pointer ${
                billingCycle === 'annual'
                  ? 'bg-[#2962ff] text-white font-bold shadow'
                  : 'text-[#8d90a2] hover:text-white'
              }`}
            >
              Annual (Save 20%)
            </button>
            <button
              onClick={() => setBillingCycle('monthly')}
              className={`px-4 py-1.5 rounded-lg text-xs font-mono transition-all cursor-pointer ${
                billingCycle === 'monthly'
                  ? 'bg-[#2962ff] text-white font-bold shadow'
                  : 'text-[#8d90a2] hover:text-white'
              }`}
            >
              Monthly Billing
            </button>
          </div>
        </div>
      </div>

      {/* Pricing Cards Grid */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-16">
        {plans.map((plan) => {
          const price = billingCycle === 'annual' ? plan.priceAnnual : plan.priceMonthly;
          return (
            <div
              key={plan.id}
              className={`bg-[#171b26] rounded-2xl p-6 sm:p-8 flex flex-col justify-between relative transition-all duration-300 ${
                plan.isPopular
                  ? 'border-2 border-[#2962ff] shadow-2xl shadow-[#2962ff]/15 ring-1 ring-[#2962ff]/50'
                  : 'border border-[#2a2e39] hover:border-[#3a3e4d]'
              }`}
            >
              {plan.isPopular && (
                <div className="absolute -top-3 left-1/2 -translate-x-1/2 bg-[#2962ff] text-white text-[10px] font-bold uppercase tracking-wider py-1 px-3 rounded-full font-mono shadow-md">
                  {plan.badge}
                </div>
              )}

              <div>
                <div className="flex justify-between items-center mb-2">
                  <h3 className="font-bold text-lg text-white font-['Hanken_Grotesk']">
                    {plan.name}
                  </h3>
                  {!plan.isPopular && (
                    <span className="text-[10px] text-[#8d90a2] font-mono border border-[#2a2e39] px-2 py-0.5 rounded">
                      {plan.badge}
                    </span>
                  )}
                </div>

                <p className="text-xs text-[#8d90a2] min-h-[36px] mb-6 leading-relaxed">
                  {plan.description}
                </p>

                {/* Price Display */}
                <div className="flex items-baseline gap-1 mb-6 pb-6 border-b border-[#2a2e39]">
                  <span className="text-3xl sm:text-4xl font-bold font-['Hanken_Grotesk'] text-white">
                    {price}
                  </span>
                  <span className="text-xs text-[#8d90a2] font-mono">/{plan.period}</span>
                </div>

                {/* Features List */}
                <div className="space-y-3 mb-8 text-xs font-mono">
                  <div className="text-[11px] font-bold uppercase tracking-wider text-[#dfe2f2]">
                    What's included:
                  </div>
                  {plan.features.map((feat, i) => (
                    <div key={i} className="flex items-start gap-2.5 text-[#b2b5be]">
                      <Check className="w-4 h-4 text-[#089981] shrink-0 mt-0.5" />
                      <span>{feat}</span>
                    </div>
                  ))}
                </div>
              </div>

              <button
                onClick={() => onSelectPlan(plan.name)}
                className={`w-full py-3.5 rounded-xl font-bold text-xs font-mono uppercase tracking-wider transition-all shadow-lg cursor-pointer ${
                  plan.isPopular
                    ? 'bg-[#2962ff] hover:brightness-110 text-white shadow-[#2962ff]/30'
                    : 'bg-[#1e222d] hover:bg-[#262a35] text-[#dfe2f2] border border-[#2a2e39]'
                }`}
              >
                {plan.buttonText}
              </button>
            </div>
          );
        })}
      </div>
    </div>
  );
};
