import React, { useState, useEffect } from 'react';
import { Header } from './components/Header';
import { HeroSection } from './components/HeroSection';
import { MarketTickerBar } from './components/MarketTickerBar';
import { CommunityTrends } from './components/CommunityTrends';
import { InteractiveChartModal } from './components/InteractiveChartModal';
import { IdeaDetailModal } from './components/IdeaDetailModal';
import { GetStartedModal } from './components/GetStartedModal';
import { CreateIdeaModal } from './components/CreateIdeaModal';
import { ProScreenerView } from './components/ProScreenerView';
import { ProBrokersView } from './components/ProBrokersView';
import { PineScriptStudioView } from './components/PineScriptStudioView';
import { PricingPlansView } from './components/PricingPlansView';
import { ConnectBrokerModal } from './components/ConnectBrokerModal';
import { Footer } from './components/Footer';
import { MarketTicker, CommunityIdea, MarketCategory } from './types';
import { INITIAL_TICKERS, INITIAL_IDEAS } from './data/mockData';
import {
  TrendingUp,
  BarChart3,
  Shield,
  Layers,
  Sparkles,
  Search,
  SlidersHorizontal,
  ArrowUpRight,
  ExternalLink,
  Award,
  Zap,
} from 'lucide-react';

export default function App() {
  const [activeNav, setActiveNav] = useState<string>('markets');
  const [tickers, setTickers] = useState<MarketTicker[]>(INITIAL_TICKERS);
  const [ideas, setIdeas] = useState<CommunityIdea[]>(INITIAL_IDEAS);
  const [activeCategory, setActiveCategory] = useState<MarketCategory>('all');

  // Modals state
  const [selectedTickerForChart, setSelectedTickerForChart] = useState<MarketTicker | null>(null);
  const [selectedIdeaForDetail, setSelectedIdeaForDetail] = useState<CommunityIdea | null>(null);
  const [showGetStartedModal, setShowGetStartedModal] = useState<boolean>(false);
  const [showCreateIdeaModal, setShowCreateIdeaModal] = useState<boolean>(false);
  const [connectBrokerName, setConnectBrokerName] = useState<string | null>(null);
  const [activeAppliedScript, setActiveAppliedScript] = useState<string | null>(null);

  // Subtle real-time market simulation updates
  useEffect(() => {
    const interval = setInterval(() => {
      setTickers((prevTickers) =>
        prevTickers.map((ticker) => {
          // 40% chance of small tick
          if (Math.random() > 0.4) {
            const shiftPercent = (Math.random() - 0.49) * 0.0015;
            const newPrice = +(ticker.price * (1 + shiftPercent)).toFixed(2);
            const newChange = +(ticker.change + shiftPercent * 10).toFixed(2);
            return {
              ...ticker,
              price: newPrice,
              change: newChange,
              formattedPrice: newPrice >= 1000 ? newPrice.toLocaleString(undefined, { minimumFractionDigits: 2 }) : newPrice.toFixed(2),
              trend: newChange > 0 ? 'bullish' : newChange < 0 ? 'bearish' : 'neutral',
            };
          }
          return ticker;
        })
      );
    }, 2800);

    return () => clearInterval(interval);
  }, []);

  // Handle Like idea
  const handleLikeIdea = (id: string, e?: React.MouseEvent) => {
    if (e) e.stopPropagation();
    setIdeas((prevIdeas) =>
      prevIdeas.map((idea) => {
        if (idea.id === id) {
          const hasLiked = !idea.hasLiked;
          return {
            ...idea,
            hasLiked,
            likes: hasLiked ? idea.likes + 1 : idea.likes - 1,
          };
        }
        return idea;
      })
    );

    // Also update current detail modal idea if open
    if (selectedIdeaForDetail && selectedIdeaForDetail.id === id) {
      setSelectedIdeaForDetail((prev) => {
        if (!prev) return null;
        const hasLiked = !prev.hasLiked;
        return {
          ...prev,
          hasLiked,
          likes: hasLiked ? prev.likes + 1 : prev.likes - 1,
        };
      });
    }
  };

  // Handle Add comment
  const handleAddComment = (ideaId: string, text: string) => {
    const newComment = {
      id: `comment-${Date.now()}`,
      author: 'You (Trader Pro)',
      avatar:
        'https://lh3.googleusercontent.com/aida/AEtjO1UokoklnIwiW_JZoqopsG5FfjQwzKOJcQwMGYTiS_YdOgQYGjdgvzeORSZq73yDMKupxCj1i-nmlAeV3S_3cUL6gjngub6EvHXXC9fmEtp7-Cyu7lImkLnb_yIZJLKcMfoZWKWc6oxZ4EHVKrSKdFRof_qK6mHodDUlKNzQiobiYEH9Bs_tt9-hyGpPDktjWCBTd7OM4cElpw44669YDDMSv5M3ZhMKLaQHwjTUmlRa2BzjM0LBWd1Tsm8',
      timeAgo: 'Just now',
      text,
      likes: 0,
    };

    setIdeas((prev) =>
      prev.map((idea) => {
        if (idea.id === ideaId) {
          return {
            ...idea,
            commentsCount: idea.commentsCount + 1,
            comments: [newComment, ...(idea.comments || [])],
          };
        }
        return idea;
      })
    );

    if (selectedIdeaForDetail && selectedIdeaForDetail.id === ideaId) {
      setSelectedIdeaForDetail((prev) => {
        if (!prev) return null;
        return {
          ...prev,
          commentsCount: prev.commentsCount + 1,
          comments: [newComment, ...(prev.comments || [])],
        };
      });
    }
  };

  // Handle Publish new Idea
  const handlePublishIdea = (newIdeaPartial: Partial<CommunityIdea>) => {
    const newIdea: CommunityIdea = {
      id: `idea-${Date.now()}`,
      title: newIdeaPartial.title || 'Untitled Trade Idea',
      description: newIdeaPartial.description || '',
      direction: newIdeaPartial.direction || 'LONG',
      symbol: newIdeaPartial.symbol || 'NVDA',
      timeframe: newIdeaPartial.timeframe || '1h',
      chartImage:
        newIdeaPartial.chartImage ||
        'https://lh3.googleusercontent.com/aida-public/AB6AXuAZwQfkywph7RGjPPUbnKDNTtZL2mbBIcLty6Sd4rwgexDIv-IoyLpCWB8-iH_ZksDAv2CA6ZEPANPhGn5kwgu_qss7-4ePyLO40gpvNPpAYPef0MiNj7Etnrnq6rT8xhMQlB2g9SrtTb39xO8ZaZdstwghkSS_fiK6LTvQE2kaxwNkWqM91FEHeXmWKla70z3zeku_664ndSWd-7mBKwKNiOBnXL0U-hoa4RxKfA2xOiFxKDdOZutV',
      author: newIdeaPartial.author || {
        name: 'You (Trader Pro)',
        avatar:
          'https://lh3.googleusercontent.com/aida/AEtjO1UokoklnIwiW_JZoqopsG5FfjQwzKOJcQwMGYTiS_YdOgQYGjdgvzeORSZq73yDMKupxCj1i-nmlAeV3S_3cUL6gjngub6EvHXXC9fmEtp7-Cyu7lImkLnb_yIZJLKcMfoZWKWc6oxZ4EHVKrSKdFRof_qK6mHodDUlKNzQiobiYEH9Bs_tt9-hyGpPDktjWCBTd7OM4cElpw44669YDDMSv5M3ZhMKLaQHwjTUmlRa2BzjM0LBWd1Tsm8',
      },
      likes: 1,
      hasLiked: true,
      commentsCount: 0,
      publishedAt: 'Just now',
      tags: newIdeaPartial.tags || ['Breakout'],
      entryPrice: newIdeaPartial.entryPrice,
      targetPrice: newIdeaPartial.targetPrice,
      stopLoss: newIdeaPartial.stopLoss,
      comments: [],
    };

    setIdeas([newIdea, ...ideas]);
  };

  const handleApplyPineScript = (scriptName: string) => {
    setActiveAppliedScript(scriptName);
    setSelectedTickerForChart(tickers[0]);
  };

  return (
    <div className="min-h-screen bg-black text-[#dfe2f2] font-['Inter'] selection:bg-[#2962ff] selection:text-white flex flex-col">
      {/* Fixed Navigation Header */}
      <Header
        activeNav={activeNav}
        setActiveNav={setActiveNav}
        tickers={tickers}
        ideas={ideas}
        onSelectTicker={(ticker) => setSelectedTickerForChart(ticker)}
        onSelectIdea={(idea) => setSelectedIdeaForDetail(idea)}
        onOpenGetStarted={() => setShowGetStartedModal(true)}
      />

      {/* Main Content Body */}
      <main className="flex-1 w-full pt-16 bg-black">
        {activeNav === 'brokers' ? (
          <ProBrokersView
            onOpenConnectModal={(brokerName) => setConnectBrokerName(brokerName)}
          />
        ) : activeNav === 'screener' || activeNav === 'products' ? (
          <ProScreenerView
            tickers={tickers}
            onSelectTicker={(t) => setSelectedTickerForChart(t)}
          />
        ) : activeNav === 'pinescript' ? (
          <PineScriptStudioView onApplyToChart={handleApplyPineScript} />
        ) : activeNav === 'pricing' ? (
          <PricingPlansView onSelectPlan={() => setShowGetStartedModal(true)} />
        ) : activeNav === 'community' ? (
          <div className="pt-6">
            <CommunityTrends
              ideas={ideas}
              onSelectIdea={(idea) => setSelectedIdeaForDetail(idea)}
              onLikeIdea={handleLikeIdea}
              onOpenCreateIdea={() => setShowCreateIdeaModal(true)}
            />
          </div>
        ) : (
          /* Default Markets Portal (Matches user screenshot) */
          <>
            {/* Hero Section */}
            <HeroSection
              onGetStarted={() => setShowGetStartedModal(true)}
              onExploreIdeas={() => {
                const el = document.getElementById('community-trends-section');
                el?.scrollIntoView({ behavior: 'smooth' });
              }}
            />

            {/* Market Ticker Bar */}
            <MarketTickerBar
              tickers={tickers}
              selectedTicker={selectedTickerForChart}
              onSelectTicker={(ticker) => setSelectedTickerForChart(ticker)}
              activeCategory={activeCategory}
              onSelectCategory={setActiveCategory}
            />

            {/* Community Trends Section */}
            <CommunityTrends
              ideas={ideas}
              onSelectIdea={(idea) => setSelectedIdeaForDetail(idea)}
              onLikeIdea={handleLikeIdea}
              onOpenCreateIdea={() => setShowCreateIdeaModal(true)}
            />
          </>
        )}
      </main>

      {/* Footer Component */}
      <Footer
        onSelectNav={(nav) => setActiveNav(nav)}
        onOpenGetStarted={() => setShowGetStartedModal(true)}
      />

      {/* Interactive Candlestick Chart Modal Studio */}
      {selectedTickerForChart && (
        <InteractiveChartModal
          ticker={selectedTickerForChart}
          appliedScript={activeAppliedScript}
          onClose={() => setSelectedTickerForChart(null)}
        />
      )}

      {/* Idea Breakdown Detail Modal */}
      {selectedIdeaForDetail && (
        <IdeaDetailModal
          idea={selectedIdeaForDetail}
          onClose={() => setSelectedIdeaForDetail(null)}
          onLike={(id) => handleLikeIdea(id)}
          onAddComment={handleAddComment}
        />
      )}

      {/* Get Started / Join Modal */}
      {showGetStartedModal && (
        <GetStartedModal onClose={() => setShowGetStartedModal(false)} />
      )}

      {/* Publish Trade Idea Modal */}
      {showCreateIdeaModal && (
        <CreateIdeaModal
          onClose={() => setShowCreateIdeaModal(false)}
          onPublish={handlePublishIdea}
        />
      )}

      {/* Connect Broker Modal */}
      {connectBrokerName && (
        <ConnectBrokerModal
          brokerName={connectBrokerName}
          onClose={() => setConnectBrokerName(null)}
        />
      )}
    </div>
  );
}
