import React, { useState } from 'react';
import { Globe, Download, Check, Sparkles } from 'lucide-react';

interface FooterProps {
  onSelectNav?: (nav: string) => void;
  onOpenGetStarted?: () => void;
}

export const Footer: React.FC<FooterProps> = ({ onSelectNav, onOpenGetStarted }) => {
  const [selectedLang, setSelectedLang] = useState('English (US)');
  const [showLangMenu, setShowLangMenu] = useState(false);
  const [showDownloadNotice, setShowDownloadNotice] = useState(false);

  const languages = ['English (US)', 'Español', 'Français', 'Deutsch', '日本語', '中文 (简体)'];

  const footerLinks = [
    {
      title: 'Products',
      items: [
        { label: 'Chart', nav: 'products' },
        { label: 'Pine Script™', nav: 'products' },
        { label: 'Stock Screener', nav: 'products' },
      ],
    },
    {
      title: 'Community',
      items: [
        { label: 'Ideas', nav: 'community' },
        { label: 'Scripts', nav: 'community' },
        { label: 'Streams', nav: 'community' },
      ],
    },
    {
      title: 'Markets',
      items: [
        { label: 'Indices', nav: 'markets' },
        { label: 'Stocks', nav: 'markets' },
        { label: 'Crypto', nav: 'markets' },
      ],
    },
    {
      title: 'About',
      items: [
        { label: 'Company', nav: 'more' },
        { label: 'Features', nav: 'more' },
        { label: 'Pricing', nav: 'more' },
      ],
    },
  ];

  return (
    <footer id="app-footer" className="w-full bg-[#0a0e19] border-t border-[#2a2e39] py-12 lg:py-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Navigation Columns */}
        <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-6 gap-8 mb-12">
          {footerLinks.map((col) => (
            <div key={col.title} className="flex flex-col gap-2.5">
              <h4 className="text-[11px] font-bold uppercase tracking-wider text-[#8d90a2] font-mono mb-1">
                {col.title}
              </h4>
              {col.items.map((item) => (
                <button
                  key={item.label}
                  onClick={() => onSelectNav && onSelectNav(item.nav)}
                  className="text-left text-xs sm:text-sm text-[#b2b5be] hover:text-[#2962ff] transition-colors cursor-pointer"
                >
                  {item.label}
                </button>
              ))}
            </div>
          ))}

          {/* Quick CTA column */}
          <div className="col-span-2 hidden lg:flex flex-col gap-3 p-4 rounded-xl bg-[#171b26] border border-[#2a2e39]">
            <span className="text-xs font-bold text-white uppercase tracking-wider font-mono">
              Desktop & Mobile App
            </span>
            <p className="text-xs text-[#8d90a2] leading-relaxed">
              Experience ultra-fast charting with multi-monitor layouts, hardware acceleration, and instant notifications.
            </p>
            <button
              onClick={() => setShowDownloadNotice(true)}
              className="mt-auto flex items-center justify-center gap-2 py-2 px-3 bg-[#262a35] hover:bg-[#313441] text-[#dfe2f2] rounded-lg text-xs font-medium border border-[#2a2e39] transition-colors cursor-pointer"
            >
              <Download className="w-3.5 h-3.5 text-[#2962ff]" />
              Download TradingView App
            </button>
          </div>
        </div>

        {/* Bottom Legal & Utility Bar */}
        <div className="border-t border-[#2a2e39] pt-8 flex flex-col md:flex-row justify-between items-center gap-4 text-xs">
          {/* Left copyright and legal */}
          <div className="flex flex-wrap items-center gap-2 sm:gap-4 text-[#8d90a2]">
            <span>© 2024 TradingView</span>
            <span>|</span>
            <button
              onClick={() => alert('Privacy Policy: TradingView protects trader data and does not sell personal trade records.')}
              className="text-[#b2b5be] hover:text-white transition-colors cursor-pointer"
            >
              Privacy Policy
            </button>
            <span>•</span>
            <button
              onClick={() => alert('Terms of Use: Real-time financial market analytics provided for informational and trading purposes.')}
              className="text-[#b2b5be] hover:text-white transition-colors cursor-pointer"
            >
              Terms
            </button>
          </div>

          {/* Right utility buttons: Language & Download */}
          <div className="flex items-center gap-3 relative">
            {/* Language Selector */}
            <div className="relative">
              <button
                onClick={() => setShowLangMenu(!showLangMenu)}
                className="flex items-center gap-1.5 p-2 text-[#8d90a2] hover:text-white hover:bg-[#1e222d] rounded-lg transition-colors cursor-pointer"
                title="Select language"
              >
                <Globe className="w-4 h-4" />
                <span className="text-xs">{selectedLang}</span>
              </button>

              {showLangMenu && (
                <div className="absolute right-0 bottom-full mb-2 w-44 bg-[#1e222d] border border-[#2a2e39] rounded-xl shadow-2xl p-1.5 z-50">
                  {languages.map((lang) => (
                    <button
                      key={lang}
                      onClick={() => {
                        setSelectedLang(lang);
                        setShowLangMenu(false);
                      }}
                      className="w-full text-left px-2.5 py-1.5 text-xs text-[#b2b5be] hover:text-white hover:bg-[#262a35] rounded-lg transition-colors flex items-center justify-between cursor-pointer"
                    >
                      <span>{lang}</span>
                      {selectedLang === lang && <Check className="w-3.5 h-3.5 text-[#089981]" />}
                    </button>
                  ))}
                </div>
              )}
            </div>

            {/* Download Icon Button */}
            <button
              onClick={() => setShowDownloadNotice(true)}
              className="p-2 text-[#8d90a2] hover:text-white hover:bg-[#1e222d] rounded-lg transition-colors cursor-pointer"
              title="Download Desktop & Mobile Apps"
            >
              <Download className="w-4 h-4" />
            </button>
          </div>
        </div>

        {showDownloadNotice && (
          <div className="mt-4 p-3 bg-[#1e222d] border border-[#2962ff]/40 rounded-xl flex items-center justify-between text-xs text-[#dfe2f2]">
            <span>TradingView is available for Windows, macOS, Linux, iOS, and Android.</span>
            <button
              onClick={() => setShowDownloadNotice(false)}
              className="text-[#2962ff] font-bold ml-3 hover:underline cursor-pointer"
            >
              Dismiss
            </button>
          </div>
        )}
      </div>
    </footer>
  );
};
