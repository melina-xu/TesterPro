import React, { useState } from 'react';
import { ArrowUp, ArrowDown, Minus, TrendingUp, BarChart2, Plus, SlidersHorizontal } from 'lucide-react';
import { MarketTicker, MarketCategory } from '../types';

interface MarketTickerBarProps {
  tickers: MarketTicker[];
  selectedTicker: MarketTicker | null;
  onSelectTicker: (ticker: MarketTicker) => void;
  activeCategory: MarketCategory;
  onSelectCategory: (category: MarketCategory) => void;
}

export const MarketTickerBar: React.FC<MarketTickerBarProps> = ({
  tickers,
  selectedTicker,
  onSelectTicker,
  activeCategory,
  onSelectCategory,
}) => {
  const categories: { id: MarketCategory; label: string }[] = [
    { id: 'all', label: 'All Markets' },
    { id: 'indices', label: 'Indices' },
    { id: 'crypto', label: 'Crypto' },
    { id: 'commodities', label: 'Commodities' },
    { id: 'forex', label: 'Forex' },
    { id: 'stocks', label: 'Stocks' },
  ];

  const displayedTickers = activeCategory === 'all'
    ? tickers
    : tickers.filter((t) => t.category === activeCategory);

  return (
    <section id="market-ticker-section" className="w-full px-4 sm:px-6 lg:px-8 -mt-8 relative z-20 max-w-7xl mx-auto">
      {/* Category selector row */}
      <div className="flex items-center justify-between mb-3 px-2">
        <div className="flex items-center gap-1.5 overflow-x-auto pb-1 scrollbar-none">
          {categories.map((cat) => (
            <button
              key={cat.id}
              id={`ticker-cat-${cat.id}`}
              onClick={() => onSelectCategory(cat.id)}
              className={`px-3 py-1 text-xs rounded-full font-medium transition-colors whitespace-nowrap cursor-pointer ${
                activeCategory === cat.id
                  ? 'bg-[#262a35] text-[#dfe2f2] border border-[#2962ff]/50 font-semibold shadow-sm'
                  : 'text-[#8d90a2] hover:text-[#dfe2f2] hover:bg-[#1e222d]'
              }`}
            >
              {cat.label}
            </button>
          ))}
        </div>

        <div className="hidden sm:flex items-center gap-2 text-xs text-[#8d90a2] font-mono">
          <span className="inline-block w-2 h-2 rounded-full bg-[#089981] animate-pulse"></span>
          <span>LIVE MARKET DATA</span>
        </div>
      </div>

      {/* Main Ticker Card Strip */}
      <div className="w-full p-2.5 sm:p-3 border border-[#2a2e39] bg-[#171b26]/90 backdrop-blur-xl rounded-xl shadow-2xl overflow-x-auto scrollbar-none">
        <div className="flex items-center gap-3 min-w-max">
          {displayedTickers.map((ticker) => {
            const isBullish = ticker.change > 0;
            const isBearish = ticker.change < 0;
            const isSelected = selectedTicker?.id === ticker.id;

            return (
              <div
                key={ticker.id}
                id={`ticker-card-${ticker.id}`}
                onClick={() => onSelectTicker(ticker)}
                className={`flex flex-col min-w-[170px] sm:min-w-[185px] bg-[#1e222d] p-3 rounded-lg hover:bg-[#313441] transition-all cursor-pointer group border ${
                  isSelected ? 'border-[#2962ff] ring-1 ring-[#2962ff]' : 'border-transparent hover:border-[#2a2e39]'
                }`}
              >
                {/* Header: Symbol + Icon */}
                <div className="flex justify-between items-center mb-1.5">
                  <span className="font-semibold text-sm text-[#dfe2f2] group-hover:text-white transition-colors">
                    {ticker.symbol}
                  </span>
                  {isBullish ? (
                    <ArrowUp className="w-4 h-4 text-[#089981] group-hover:scale-125 transition-transform" />
                  ) : isBearish ? (
                    <ArrowDown className="w-4 h-4 text-[#f23645] group-hover:scale-125 transition-transform" />
                  ) : (
                    <Minus className="w-4 h-4 text-[#8d90a2] group-hover:scale-125 transition-transform" />
                  )}
                </div>

                {/* Body: Price + Change */}
                <div className="flex justify-between items-end font-mono">
                  <span className="text-xs sm:text-sm text-[#c3c5d8] font-medium tracking-tight">
                    {ticker.formattedPrice}
                  </span>
                  <span
                    className={`text-xs font-semibold ${
                      isBullish
                        ? 'text-[#089981]'
                        : isBearish
                        ? 'text-[#f23645]'
                        : 'text-[#8d90a2]'
                    }`}
                  >
                    {isBullish ? `+${ticker.change.toFixed(2)}%` : isBearish ? `${ticker.change.toFixed(2)}%` : '0.00%'}
                  </span>
                </div>

                {/* Subtitle / 24h range tiny indicator */}
                <div className="mt-1.5 flex items-center justify-between text-[10px] text-[#8d90a2] border-t border-[#2a2e39]/60 pt-1">
                  <span>Vol: {ticker.volume}</span>
                  <span className="group-hover:text-[#2962ff] transition-colors flex items-center gap-0.5">
                    Chart <BarChart2 className="w-2.5 h-2.5" />
                  </span>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};
