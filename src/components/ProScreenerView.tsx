import React, { useState, useEffect } from 'react';
import {
  TrendingUp,
  TrendingDown,
  Activity,
  Layers,
  Sparkles,
  BarChart2,
  RefreshCw,
  Search,
  Filter,
  CheckCircle2,
  AlertCircle,
  Clock,
  Zap,
  ArrowUpRight,
  ArrowDownRight,
  Sliders,
} from 'lucide-react';
import { MarketTicker } from '../types';

interface ProScreenerViewProps {
  tickers: MarketTicker[];
  onSelectTicker: (ticker: MarketTicker) => void;
}

export const ProScreenerView: React.FC<ProScreenerViewProps> = ({ tickers, onSelectTicker }) => {
  const [screenerCategory, setScreenerCategory] = useState<string>('all');
  const [filterRating, setFilterRating] = useState<string>('all');
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [sortBy, setSortBy] = useState<'change' | 'price' | 'volume' | 'rsi'>('change');
  const [sortOrder, setSortOrder] = useState<'asc' | 'desc'>('desc');
  const [autoRefresh, setAutoRefresh] = useState(true);
  const [lastUpdated, setLastUpdated] = useState(new Date().toLocaleTimeString());

  // Technical calculations simulation for screener items
  const enrichedTickers = tickers.map((t, idx) => {
    // Generate realistic technical indicators based on trend & change
    const isBull = t.change >= 0;
    const rsi = +(50 + t.change * 4.5 + (idx % 5) * 2).toFixed(1);
    const clampedRsi = Math.min(88, Math.max(18, rsi));
    
    // Technical rating
    let rating: 'STRONG BUY' | 'BUY' | 'NEUTRAL' | 'SELL' | 'STRONG SELL' = 'NEUTRAL';
    if (clampedRsi > 70 && t.change > 1.5) rating = 'STRONG BUY';
    else if (clampedRsi > 55 && t.change > 0) rating = 'BUY';
    else if (clampedRsi < 35 && t.change < -1.5) rating = 'STRONG SELL';
    else if (clampedRsi < 45 && t.change < 0) rating = 'SELL';

    // Moving average crosses
    const maSignal = isBull ? 'Above EMA 20/50' : 'Below EMA 20/50';
    const volumeScore = t.volume.includes('B') ? 'Ultra High' : t.volume.includes('M') ? 'High' : 'Normal';
    const volatility = (Math.abs(t.change) * 0.8 + 0.4).toFixed(2) + '%';
    const peRatio = t.category === 'stocks' ? (idx % 2 === 0 ? '34.2x' : '28.5x') : '—';
    const marketCap = t.category === 'stocks' ? (t.symbol === 'NVDA' ? '$3.15T' : '$3.45T') : t.category === 'crypto' ? (t.symbol === 'BTCUSD' ? '$1.28T' : '$415B') : '—';

    return {
      ...t,
      rsi: clampedRsi,
      rating,
      maSignal,
      volumeScore,
      volatility,
      peRatio,
      marketCap,
    };
  });

  const filtered = enrichedTickers
    .filter((t) => {
      if (screenerCategory !== 'all' && t.category !== screenerCategory) return false;
      if (filterRating !== 'all' && t.rating !== filterRating) return false;
      if (
        searchQuery &&
        !t.symbol.toLowerCase().includes(searchQuery.toLowerCase()) &&
        !t.name.toLowerCase().includes(searchQuery.toLowerCase())
      ) {
        return false;
      }
      return true;
    })
    .sort((a, b) => {
      let diff = 0;
      if (sortBy === 'change') diff = a.change - b.change;
      if (sortBy === 'price') diff = a.price - b.price;
      if (sortBy === 'rsi') diff = a.rsi - b.rsi;
      return sortOrder === 'desc' ? -diff : diff;
    });

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      {/* Top Header Bar */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-6 pb-6 border-b border-[#2a2e39]">
        <div>
          <div className="flex items-center gap-2 mb-1">
            <span className="px-2 py-0.5 text-[10px] font-bold uppercase tracking-wider bg-[#2962ff]/15 text-[#2962ff] rounded border border-[#2962ff]/30 font-mono">
              Professional Screener v4.8
            </span>
            <span className="flex items-center gap-1 text-[11px] text-[#089981] font-mono">
              <span className="w-1.5 h-1.5 rounded-full bg-[#089981] animate-ping" />
              Live Feed Connected
            </span>
          </div>
          <h1 className="font-['Hanken_Grotesk'] text-2xl sm:text-3xl font-bold text-white tracking-tight">
            Multi-Asset Technical Screener
          </h1>
          <p className="text-xs sm:text-sm text-[#8d90a2] mt-1">
            Scan across indices, equities, crypto, and commodities with real-time RSI, EMA momentum, and algorithmic ratings.
          </p>
        </div>

        <div className="flex items-center gap-3">
          <div className="text-right hidden sm:block">
            <div className="text-[10px] text-[#8d90a2] font-mono uppercase">Last Synced</div>
            <div className="text-xs text-[#dfe2f2] font-mono">{lastUpdated}</div>
          </div>
          <button
            onClick={() => setLastUpdated(new Date().toLocaleTimeString())}
            className="flex items-center gap-1.5 px-3 py-2 bg-[#1e222d] hover:bg-[#262a35] border border-[#2a2e39] text-[#dfe2f2] rounded-xl text-xs font-mono transition-colors cursor-pointer"
          >
            <RefreshCw className="w-3.5 h-3.5 text-[#2962ff]" />
            Refresh
          </button>
        </div>
      </div>

      {/* Filter Ribbon & Metrics Bar */}
      <div className="bg-[#171b26] border border-[#2a2e39] rounded-2xl p-4 mb-6 shadow-xl space-y-3">
        <div className="flex flex-wrap items-center justify-between gap-3">
          {/* Asset Category Filter */}
          <div className="flex items-center gap-1.5 overflow-x-auto pb-1">
            {[
              { id: 'all', label: 'All Markets' },
              { id: 'stocks', label: 'Stocks' },
              { id: 'crypto', label: 'Crypto' },
              { id: 'indices', label: 'Indices' },
              { id: 'commodities', label: 'Commodities' },
              { id: 'forex', label: 'Forex' },
            ].map((cat) => (
              <button
                key={cat.id}
                onClick={() => setScreenerCategory(cat.id)}
                className={`px-3 py-1.5 text-xs rounded-xl font-mono transition-all cursor-pointer ${
                  screenerCategory === cat.id
                    ? 'bg-[#2962ff] text-white font-bold shadow-md shadow-[#2962ff]/20'
                    : 'bg-[#1e222d] text-[#8d90a2] hover:text-white border border-[#2a2e39]'
                }`}
              >
                {cat.label}
              </button>
            ))}
          </div>

          {/* Search bar inside screener */}
          <div className="relative min-w-[200px] flex-1 max-w-xs">
            <Search className="w-3.5 h-3.5 text-[#8d90a2] absolute left-3 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Filter symbol or company..."
              className="w-full bg-[#131722] border border-[#2a2e39] rounded-xl py-1.5 pl-8 pr-3 text-xs text-white placeholder-[#8d90a2] outline-none focus:border-[#2962ff]"
            />
          </div>
        </div>

        {/* Secondary Rating Filter Bar */}
        <div className="flex flex-wrap items-center justify-between gap-3 pt-2 border-t border-[#2a2e39]/60 text-xs font-mono">
          <div className="flex items-center gap-2">
            <span className="text-[#8d90a2] text-[11px] uppercase">Technical Bias:</span>
            {['all', 'STRONG BUY', 'BUY', 'NEUTRAL', 'SELL', 'STRONG SELL'].map((r) => (
              <button
                key={r}
                onClick={() => setFilterRating(r)}
                className={`px-2 py-0.5 text-[11px] rounded transition-colors cursor-pointer ${
                  filterRating === r
                    ? 'bg-[#262a35] text-white font-bold border border-[#2962ff]/50'
                    : 'text-[#8d90a2] hover:text-white'
                }`}
              >
                {r}
              </button>
            ))}
          </div>

          <div className="flex items-center gap-3 text-[#8d90a2] text-xs">
            <span>Showing {filtered.length} matched assets</span>
          </div>
        </div>
      </div>

      {/* Pro Data Table */}
      <div className="bg-[#171b26] border border-[#2a2e39] rounded-2xl overflow-hidden shadow-2xl">
        <div className="overflow-x-auto">
          <table className="w-full text-left font-mono text-xs">
            <thead className="bg-[#131722] text-[#8d90a2] uppercase text-[10px] tracking-wider border-b border-[#2a2e39]">
              <tr>
                <th className="p-3.5 pl-4">Asset</th>
                <th className="p-3.5">Price</th>
                <th className="p-3.5 cursor-pointer hover:text-white" onClick={() => {
                  setSortBy('change');
                  setSortOrder(sortOrder === 'asc' ? 'desc' : 'asc');
                }}>
                  24h Change {sortBy === 'change' && (sortOrder === 'desc' ? '↓' : '↑')}
                </th>
                <th className="p-3.5">Technical Rating</th>
                <th className="p-3.5 cursor-pointer hover:text-white" onClick={() => {
                  setSortBy('rsi');
                  setSortOrder(sortOrder === 'asc' ? 'desc' : 'asc');
                }}>
                  RSI (14) {sortBy === 'rsi' && (sortOrder === 'desc' ? '↓' : '↑')}
                </th>
                <th className="p-3.5">EMA Alignment</th>
                <th className="p-3.5">24h Range</th>
                <th className="p-3.5">Volume</th>
                <th className="p-3.5">Mkt Cap / Val</th>
                <th className="p-3.5 text-right pr-4">Action</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#2a2e39]/60">
              {filtered.map((item) => {
                const isUp = item.change >= 0;
                return (
                  <tr
                    key={item.id}
                    onClick={() => onSelectTicker(item)}
                    className="hover:bg-[#1e222d] transition-colors cursor-pointer group"
                  >
                    {/* Symbol & Name */}
                    <td className="p-3.5 pl-4">
                      <div className="flex items-center gap-2">
                        <span className={`w-2 h-2 rounded-full ${isUp ? 'bg-[#089981]' : 'bg-[#f23645]'}`} />
                        <div>
                          <div className="font-bold text-white group-hover:text-[#2962ff] transition-colors flex items-center gap-1.5">
                            {item.symbol}
                            <span className="text-[9px] uppercase px-1 py-0.2 rounded bg-[#262a35] text-[#8d90a2] font-normal">
                              {item.category}
                            </span>
                          </div>
                          <div className="text-[10px] text-[#8d90a2] truncate max-w-[130px]">{item.name}</div>
                        </div>
                      </div>
                    </td>

                    {/* Price */}
                    <td className="p-3.5 font-bold text-white">${item.formattedPrice}</td>

                    {/* Change */}
                    <td className="p-3.5">
                      <div className={`inline-flex items-center gap-0.5 px-2 py-0.5 rounded font-bold ${
                        isUp ? 'text-[#089981] bg-[#089981]/10' : 'text-[#f23645] bg-[#f23645]/10'
                      }`}>
                        {isUp ? <ArrowUpRight className="w-3.5 h-3.5" /> : <ArrowDownRight className="w-3.5 h-3.5" />}
                        {isUp ? `+${item.change}%` : `${item.change}%`}
                      </div>
                    </td>

                    {/* Technical Rating */}
                    <td className="p-3.5">
                      <span
                        className={`px-2 py-0.5 rounded font-bold text-[10px] tracking-wider ${
                          item.rating.includes('STRONG BUY')
                            ? 'bg-[#089981] text-white'
                            : item.rating === 'BUY'
                            ? 'bg-[#089981]/20 text-[#089981] border border-[#089981]/40'
                            : item.rating.includes('STRONG SELL')
                            ? 'bg-[#f23645] text-white'
                            : item.rating === 'SELL'
                            ? 'bg-[#f23645]/20 text-[#f23645] border border-[#f23645]/40'
                            : 'bg-[#2a2e39] text-[#b2b5be]'
                        }`}
                      >
                        {item.rating}
                      </span>
                    </td>

                    {/* RSI */}
                    <td className="p-3.5">
                      <div className="flex items-center gap-2">
                        <span className={`font-bold ${
                          item.rsi > 70 ? 'text-[#089981]' : item.rsi < 30 ? 'text-[#f23645]' : 'text-[#dfe2f2]'
                        }`}>
                          {item.rsi}
                        </span>
                        <div className="w-12 h-1.5 bg-[#131722] rounded-full overflow-hidden">
                          <div
                            className={`h-full ${item.rsi > 70 ? 'bg-[#089981]' : item.rsi < 30 ? 'bg-[#f23645]' : 'bg-[#2962ff]'}`}
                            style={{ width: `${item.rsi}%` }}
                          />
                        </div>
                      </div>
                    </td>

                    {/* EMA */}
                    <td className="p-3.5">
                      <span className={`text-[11px] ${isUp ? 'text-[#089981]' : 'text-[#f23645]'}`}>
                        {item.maSignal}
                      </span>
                    </td>

                    {/* 24h High / Low */}
                    <td className="p-3.5 text-[#8d90a2]">
                      <span className="text-white">${item.high24h}</span> / ${item.low24h}
                    </td>

                    {/* Volume */}
                    <td className="p-3.5 text-[#dfe2f2]">
                      <div>{item.volume}</div>
                      <div className="text-[9px] text-[#8d90a2]">{item.volumeScore}</div>
                    </td>

                    {/* Market Cap */}
                    <td className="p-3.5 text-[#8d90a2]">{item.marketCap}</td>

                    {/* Action */}
                    <td className="p-3.5 text-right pr-4">
                      <button
                        onClick={(e) => {
                          e.stopPropagation();
                          onSelectTicker(item);
                        }}
                        className="px-3 py-1 bg-[#2962ff] hover:brightness-110 text-white rounded-lg font-bold text-xs shadow-md shadow-[#2962ff]/20 transition-all cursor-pointer"
                      >
                        Launch Chart ↗
                      </button>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};
