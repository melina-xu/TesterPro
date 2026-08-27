import React, { useState, useRef, useEffect } from 'react';
import { Search, Bell, Activity, Globe, ChevronDown, Check, Sparkles, TrendingUp, X } from 'lucide-react';
import { MarketTicker, CommunityIdea } from '../types';

interface HeaderProps {
  onSelectTicker: (ticker: MarketTicker) => void;
  onSelectIdea: (idea: CommunityIdea) => void;
  tickers: MarketTicker[];
  ideas: CommunityIdea[];
  onOpenGetStarted: () => void;
  activeNav: string;
  setActiveNav: (nav: string) => void;
}

export const Header: React.FC<HeaderProps> = ({
  onSelectTicker,
  onSelectIdea,
  tickers,
  ideas,
  onOpenGetStarted,
  activeNav,
  setActiveNav,
}) => {
  const [searchQuery, setSearchQuery] = useState('');
  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const [showNotifications, setShowNotifications] = useState(false);
  const [showProfileMenu, setShowProfileMenu] = useState(false);
  const searchRef = useRef<HTMLDivElement>(null);

  // Close search when clicking outside
  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      if (searchRef.current && !searchRef.current.contains(e.target as Node)) {
        setIsSearchOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const filteredTickers = tickers.filter(
    (t) =>
      t.symbol.toLowerCase().includes(searchQuery.toLowerCase()) ||
      t.name.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const filteredIdeas = ideas.filter(
    (i) =>
      i.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      i.symbol.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const navItems = [
    { id: 'markets', label: 'Markets' },
    { id: 'screener', label: 'Screener' },
    { id: 'community', label: 'Community' },
    { id: 'pinescript', label: 'Pine Script™' },
    { id: 'brokers', label: 'Brokers' },
    { id: 'pricing', label: 'Pricing', badge: 'PRO' },
  ];

  return (
    <header id="app-header" className="fixed top-0 w-full z-50 bg-[#000000]/85 backdrop-blur-md border-b border-[#2a2e39]">
      <div className="h-16 w-full px-4 sm:px-6 lg:px-8 flex items-center justify-between max-w-7xl mx-auto">
        {/* Brand & Left Navigation */}
        <div className="flex items-center gap-6 lg:gap-8">
          <button
            id="brand-logo-btn"
            onClick={() => setActiveNav('markets')}
            className="flex items-center gap-2 group cursor-pointer focus:outline-none"
          >
            <div className="w-8 h-8 rounded-lg bg-[#2962ff] flex items-center justify-center text-white shadow-lg shadow-[#2962ff]/30 group-hover:scale-105 transition-transform">
              <Activity className="w-5 h-5 stroke-[2.5]" />
            </div>
            <span className="font-['Hanken_Grotesk'] text-xl font-bold tracking-tight text-[#dfe2f2] group-hover:text-white transition-colors">
              TradingView
            </span>
          </button>

          <nav className="hidden lg:flex items-center gap-6" aria-label="Main Navigation">
            {navItems.map((item) => {
              const isActive = activeNav === item.id;
              return (
                <button
                  key={item.id}
                  id={`nav-${item.id}`}
                  onClick={() => setActiveNav(item.id)}
                  className={`text-sm font-medium transition-colors py-1 cursor-pointer flex items-center gap-1.5 ${
                    isActive
                      ? 'text-[#dfe2f2] font-semibold border-b-2 border-[#2962ff]'
                      : 'text-[#b2b5be] hover:text-[#dfe2f2]'
                  }`}
                >
                  {item.label}
                  {item.badge && (
                    <span className="text-[9px] font-bold px-1.5 py-0.2 rounded bg-[#2962ff] text-white font-mono shadow-sm">
                      {item.badge}
                    </span>
                  )}
                </button>
              );
            })}
          </nav>
        </div>

        {/* Global Search Bar with Auto-suggest */}
        <div ref={searchRef} className="relative flex-1 max-w-md mx-4 lg:mx-8">
          <div className="relative w-full">
            <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 text-[#b2b5be] w-4 h-4" />
            <input
              id="global-search-input"
              type="text"
              value={searchQuery}
              onChange={(e) => {
                setSearchQuery(e.target.value);
                setIsSearchOpen(true);
              }}
              onFocus={() => setIsSearchOpen(true)}
              placeholder="Search markets, ideas, symbols..."
              className="w-full bg-[#262a35] border border-transparent focus:border-[#2962ff]/50 rounded-lg py-2 pl-10 pr-8 text-xs sm:text-sm text-[#dfe2f2] placeholder-[#8d90a2] focus:ring-1 focus:ring-[#2962ff] outline-none transition-all"
            />
            {searchQuery && (
              <button
                onClick={() => setSearchQuery('')}
                className="absolute right-3 top-1/2 -translate-y-1/2 text-[#b2b5be] hover:text-white"
              >
                <X className="w-3.5 h-3.5" />
              </button>
            )}
          </div>

          {/* Search Dropdown Popup */}
          {isSearchOpen && (searchQuery.trim().length > 0 || true) && isSearchOpen && (
            <div className="absolute top-full left-0 right-0 mt-2 bg-[#1e222d] border border-[#2a2e39] rounded-xl shadow-2xl overflow-hidden z-50 max-h-96 overflow-y-auto">
              <div className="p-2 border-b border-[#2a2e39] flex items-center justify-between text-xs text-[#8d90a2] font-mono">
                <span>{searchQuery ? `RESULTS FOR "${searchQuery}"` : 'TRENDING MARKETS & IDEAS'}</span>
                <span className="text-[10px]">ESC to close</span>
              </div>

              {/* Markets Group */}
              <div className="p-2">
                <div className="text-[11px] font-semibold uppercase tracking-wider text-[#8d90a2] px-2 py-1">
                  Markets & Symbols
                </div>
                {filteredTickers.slice(0, 4).map((ticker) => (
                  <div
                    key={ticker.id}
                    onClick={() => {
                      onSelectTicker(ticker);
                      setIsSearchOpen(false);
                    }}
                    className="flex items-center justify-between p-2 hover:bg-[#262a35] rounded-lg cursor-pointer transition-colors group"
                  >
                    <div className="flex items-center gap-2.5">
                      <span className="font-semibold text-sm text-[#dfe2f2] group-hover:text-[#2962ff]">
                        {ticker.symbol}
                      </span>
                      <span className="text-xs text-[#8d90a2] truncate max-w-[140px]">{ticker.name}</span>
                    </div>
                    <div className="text-right font-mono text-xs">
                      <div className="text-[#dfe2f2]">{ticker.formattedPrice}</div>
                      <div
                        className={
                          ticker.change > 0
                            ? 'text-[#089981]'
                            : ticker.change < 0
                            ? 'text-[#f23645]'
                            : 'text-[#8d90a2]'
                        }
                      >
                        {ticker.change > 0 ? `+${ticker.change}%` : `${ticker.change}%`}
                      </div>
                    </div>
                  </div>
                ))}
              </div>

              {/* Ideas Group */}
              {filteredIdeas.length > 0 && (
                <div className="p-2 border-t border-[#2a2e39]">
                  <div className="text-[11px] font-semibold uppercase tracking-wider text-[#8d90a2] px-2 py-1">
                    Community Trade Ideas
                  </div>
                  {filteredIdeas.slice(0, 3).map((idea) => (
                    <div
                      key={idea.id}
                      onClick={() => {
                        onSelectIdea(idea);
                        setIsSearchOpen(false);
                      }}
                      className="p-2 hover:bg-[#262a35] rounded-lg cursor-pointer transition-colors"
                    >
                      <div className="flex items-center gap-2 mb-1">
                        <span
                          className={`text-[10px] font-bold px-1.5 py-0.5 rounded ${
                            idea.direction === 'LONG'
                              ? 'bg-[#089981]/20 text-[#089981]'
                              : idea.direction === 'SHORT'
                              ? 'bg-[#f23645]/20 text-[#f23645]'
                              : 'bg-[#2a2e39] text-[#b2b5be]'
                          }`}
                        >
                          {idea.direction}
                        </span>
                        <span className="text-xs font-mono text-[#8d90a2]">{idea.symbol}</span>
                        <span className="text-xs text-[#8d90a2] ml-auto">by {idea.author.name}</span>
                      </div>
                      <p className="text-xs text-[#dfe2f2] line-clamp-1 font-medium">{idea.title}</p>
                    </div>
                  ))}
                </div>
              )}
            </div>
          )}
        </div>

        {/* Right Actions: Notifications, Get Started, Profile */}
        <div className="flex items-center gap-2 sm:gap-3">
          {/* Notifications Button */}
          <div className="relative">
            <button
              id="notifications-btn"
              onClick={() => setShowNotifications(!showNotifications)}
              className="p-2 text-[#b2b5be] hover:text-[#dfe2f2] hover:bg-[#313441] rounded-full transition-colors relative cursor-pointer"
              aria-label="Notifications"
            >
              <Bell className="w-5 h-5" />
              <span className="absolute top-1.5 right-1.5 w-2 h-2 bg-[#2962ff] rounded-full ring-2 ring-black animate-pulse" />
            </button>

            {showNotifications && (
              <div className="absolute right-0 mt-2 w-80 bg-[#1e222d] border border-[#2a2e39] rounded-xl shadow-2xl p-3 z-50">
                <div className="flex items-center justify-between pb-2 border-b border-[#2a2e39] mb-2">
                  <span className="text-xs font-bold text-[#dfe2f2] uppercase tracking-wider font-mono">
                    Market Alerts & Updates
                  </span>
                  <span className="text-[10px] text-[#2962ff] cursor-pointer hover:underline">Mark read</span>
                </div>
                <div className="space-y-2 text-xs">
                  <div className="p-2 rounded-lg bg-[#262a35]/60 hover:bg-[#262a35] transition-colors cursor-pointer">
                    <div className="flex items-center justify-between text-[#089981] font-semibold text-[11px] mb-1">
                      <span>NVDA Breakout Alert</span>
                      <span className="text-[#8d90a2] font-normal">10m ago</span>
                    </div>
                    <p className="text-[#b2b5be]">Price crossed above key pivot level $128.00 with surging volume.</p>
                  </div>
                  <div className="p-2 rounded-lg bg-[#262a35]/60 hover:bg-[#262a35] transition-colors cursor-pointer">
                    <div className="flex items-center justify-between text-[#2962ff] font-semibold text-[11px] mb-1">
                      <span>MacroMaster Published</span>
                      <span className="text-[#8d90a2] font-normal">1h ago</span>
                    </div>
                    <p className="text-[#b2b5be]">New trade idea: "Gold rejecting major resistance zone."</p>
                  </div>
                </div>
              </div>
            )}
          </div>

          {/* Get Started CTA */}
          <button
            id="header-get-started-btn"
            onClick={onOpenGetStarted}
            className="px-4 py-2 bg-[#2962ff] text-white rounded-lg font-semibold text-xs sm:text-sm hover:brightness-110 active:scale-95 transition-all shadow-md shadow-[#2962ff]/20 cursor-pointer"
          >
            Get Started
          </button>

          {/* Profile Avatar */}
          <div className="relative">
            <button
              id="profile-avatar-btn"
              onClick={() => setShowProfileMenu(!showProfileMenu)}
              className="flex items-center gap-1 focus:outline-none cursor-pointer"
            >
              <img
                src="https://lh3.googleusercontent.com/aida/AEtjO1UokoklnIwiW_JZoqopsG5FfjQwzKOJcQwMGYTiS_YdOgQYGjdgvzeORSZq73yDMKupxCj1i-nmlAeV3S_3cUL6gjngub6EvHXXC9fmEtp7-Cyu7lImkLnb_yIZJLKcMfoZWKWc6oxZ4EHVKrSKdFRof_qK6mHodDUlKNzQiobiYEH9Bs_tt9-hyGpPDktjWCBTd7OM4cElpw44669YDDMSv5M3ZhMKLaQHwjTUmlRa2BzjM0LBWd1Tsm8"
                alt="User Profile"
                referrerPolicy="no-referrer"
                className="w-8 h-8 rounded-full object-cover border border-[#2a2e39] hover:ring-2 hover:ring-[#2962ff] transition-all"
              />
            </button>

            {showProfileMenu && (
              <div className="absolute right-0 mt-2 w-56 bg-[#1e222d] border border-[#2a2e39] rounded-xl shadow-2xl p-2 z-50">
                <div className="p-2 border-b border-[#2a2e39] mb-1">
                  <div className="text-xs font-bold text-[#dfe2f2]">Trader Pro Account</div>
                  <div className="text-[11px] text-[#8d90a2]">melina.trader@market.io</div>
                </div>
                <button
                  onClick={() => {
                    setActiveNav('products');
                    setShowProfileMenu(false);
                  }}
                  className="w-full text-left px-2 py-1.5 text-xs text-[#b2b5be] hover:text-white hover:bg-[#262a35] rounded-lg transition-colors"
                >
                  My Watchlists & Charts
                </button>
                <button
                  onClick={() => {
                    setActiveNav('community');
                    setShowProfileMenu(false);
                  }}
                  className="w-full text-left px-2 py-1.5 text-xs text-[#b2b5be] hover:text-white hover:bg-[#262a35] rounded-lg transition-colors"
                >
                  Published Ideas & Scripts
                </button>
                <button
                  onClick={onOpenGetStarted}
                  className="w-full text-left px-2 py-1.5 text-xs text-[#2962ff] font-medium hover:bg-[#262a35] rounded-lg transition-colors"
                >
                  Upgrade to PRO+
                </button>
              </div>
            )}
          </div>
        </div>
      </div>
    </header>
  );
};
