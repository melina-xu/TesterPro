import React, { useState } from 'react';
import {
  TrendingUp,
  TrendingDown,
  Minus,
  ArrowRight,
  ThumbsUp,
  MessageSquare,
  Share2,
  Bookmark,
  PlusCircle,
  Filter,
  Sparkles,
} from 'lucide-react';
import { CommunityIdea, IdeaDirection } from '../types';

interface CommunityTrendsProps {
  ideas: CommunityIdea[];
  onSelectIdea: (idea: CommunityIdea) => void;
  onLikeIdea: (id: string, e: React.MouseEvent) => void;
  onOpenCreateIdea?: () => void;
}

export const CommunityTrends: React.FC<CommunityTrendsProps> = ({
  ideas,
  onSelectIdea,
  onLikeIdea,
  onOpenCreateIdea,
}) => {
  const [filterDirection, setFilterDirection] = useState<'ALL' | IdeaDirection>('ALL');
  const [selectedTag, setSelectedTag] = useState<string>('all');
  const [sortBy, setSortBy] = useState<'trending' | 'popular' | 'latest'>('trending');

  const filteredIdeas = ideas
    .filter((idea) => {
      if (filterDirection !== 'ALL' && idea.direction !== filterDirection) return false;
      if (selectedTag !== 'all' && !idea.tags.some((t) => t.toLowerCase() === selectedTag.toLowerCase())) {
        return false;
      }
      return true;
    })
    .sort((a, b) => {
      if (sortBy === 'popular') return b.likes - a.likes;
      if (sortBy === 'latest') return b.id.localeCompare(a.id);
      return 0; // default trending order
    });

  const getDirectionBadge = (direction: IdeaDirection) => {
    switch (direction) {
      case 'LONG':
        return (
          <span className="absolute top-2 right-2 bg-black/80 backdrop-blur-sm px-2 py-1 rounded text-[10px] text-[#089981] font-bold flex items-center gap-1 tracking-wider border border-[#089981]/30">
            <TrendingUp className="w-3 h-3" /> LONG
          </span>
        );
      case 'SHORT':
        return (
          <span className="absolute top-2 right-2 bg-black/80 backdrop-blur-sm px-2 py-1 rounded text-[10px] text-[#f23645] font-bold flex items-center gap-1 tracking-wider border border-[#f23645]/30">
            <TrendingDown className="w-3 h-3" /> SHORT
          </span>
        );
      case 'EDUCATIONAL':
      default:
        return (
          <span className="absolute top-2 right-2 bg-black/80 backdrop-blur-sm px-2 py-1 rounded text-[10px] text-[#b2b5be] font-bold flex items-center gap-1 tracking-wider border border-[#2a2e39]">
            <Minus className="w-3 h-3" /> EDUCATIONAL
          </span>
        );
    }
  };

  return (
    <section id="community-trends-section" className="w-full px-4 sm:px-6 lg:px-8 py-16 sm:py-24 max-w-7xl mx-auto">
      {/* Section Header with Title & Explore Action */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6 sm:mb-8">
        <div>
          <h2 className="font-['Hanken_Grotesk'] text-3xl sm:text-4xl lg:text-5xl font-bold text-[#dfe2f2] tracking-tight">
            Community Trends
          </h2>
          <p className="text-sm text-[#8d90a2] mt-1">
            Real-time trade ideas, macro insights, and price action strategies from verified analysts.
          </p>
        </div>

        <div className="flex items-center gap-3">
          {onOpenCreateIdea && (
            <button
              onClick={onOpenCreateIdea}
              className="hidden md:flex items-center gap-1.5 px-3 py-1.5 bg-[#262a35] hover:bg-[#313441] text-xs text-[#dfe2f2] rounded-lg border border-[#2a2e39] font-medium transition-colors cursor-pointer"
            >
              <PlusCircle className="w-3.5 h-3.5 text-[#2962ff]" />
              Publish Idea
            </button>
          )}

          <button
            id="explore-ideas-btn"
            onClick={() => setFilterDirection('ALL')}
            className="text-[#2962ff] font-semibold text-sm sm:text-base hover:text-[#b6c4ff] transition-colors flex items-center gap-1 group cursor-pointer"
          >
            Explore ideas
            <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
          </button>
        </div>
      </div>

      {/* Filter Tabs & Sorting */}
      <div className="flex flex-wrap items-center justify-between gap-3 mb-8 pb-4 border-b border-[#2a2e39]">
        {/* Direction pills */}
        <div className="flex items-center gap-2 overflow-x-auto pb-1">
          {(['ALL', 'LONG', 'SHORT', 'EDUCATIONAL'] as const).map((dir) => (
            <button
              key={dir}
              onClick={() => setFilterDirection(dir)}
              className={`px-3 py-1 text-xs rounded-lg font-medium transition-all cursor-pointer ${
                filterDirection === dir
                  ? 'bg-[#2962ff] text-white shadow-md shadow-[#2962ff]/20'
                  : 'bg-[#1e222d] text-[#b2b5be] hover:text-[#dfe2f2] hover:bg-[#262a35]'
              }`}
            >
              {dir === 'ALL' ? 'All Trends' : dir}
            </button>
          ))}
        </div>

        {/* Sort Controls */}
        <div className="flex items-center gap-2 text-xs font-mono text-[#8d90a2]">
          <span className="hidden sm:inline">SORT BY:</span>
          <select
            value={sortBy}
            onChange={(e) => setSortBy(e.target.value as any)}
            className="bg-[#1e222d] border border-[#2a2e39] text-[#dfe2f2] rounded-lg px-2.5 py-1 text-xs outline-none focus:border-[#2962ff] cursor-pointer"
          >
            <option value="trending">🔥 Trending</option>
            <option value="popular">👍 Most Liked</option>
            <option value="latest">⏱️ Latest</option>
          </select>
        </div>
      </div>

      {/* Cards Grid Matching Screenshot */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredIdeas.map((idea) => (
          <article
            key={idea.id}
            id={`idea-card-${idea.id}`}
            onClick={() => onSelectIdea(idea)}
            className="bg-[#171b26] border border-[#2a2e39]/80 rounded-xl overflow-hidden hover:shadow-2xl hover:border-[#2962ff]/50 transition-all duration-300 group flex flex-col h-full cursor-pointer"
          >
            {/* Chart Thumbnail Header */}
            <div className="w-full h-48 relative overflow-hidden bg-[#0f131e]">
              <div
                className="absolute inset-0 bg-cover bg-center group-hover:scale-105 transition-transform duration-500"
                style={{ backgroundImage: `url('${idea.chartImage}')` }}
              />
              {/* Dark subtle overlay for legibility */}
              <div className="absolute inset-0 bg-gradient-to-t from-[#171b26] via-transparent to-black/30 pointer-events-none" />

              {/* Direction Badge */}
              {getDirectionBadge(idea.direction)}
            </div>

            {/* Idea Card Body */}
            <div className="p-4 flex flex-col flex-1">
              {/* Title */}
              <h3 className="font-semibold text-base sm:text-lg text-[#dfe2f2] group-hover:text-white mb-2 line-clamp-2 transition-colors leading-snug">
                {idea.title}
              </h3>

              {/* Symbol Tag & Timeframe */}
              <div className="flex items-center gap-2 mb-4">
                <span className="bg-[#313441] px-2 py-0.5 rounded text-[11px] font-bold font-mono text-[#c3c5d8]">
                  {idea.symbol}
                </span>
                <span className="text-xs text-[#8d90a2] font-mono">{idea.timeframe}</span>
                {idea.targetPrice && (
                  <span className="text-[10px] text-[#089981] font-mono ml-auto bg-[#089981]/10 px-1.5 py-0.5 rounded">
                    Target {idea.targetPrice}
                  </span>
                )}
              </div>

              {/* Author & Stats Footer */}
              <div className="mt-auto flex items-center gap-2 pt-3 border-t border-[#2a2e39]">
                <img
                  className="w-6 h-6 rounded-full object-cover border border-[#2a2e39]"
                  src={idea.author.avatar}
                  alt={idea.author.name}
                  referrerPolicy="no-referrer"
                />
                <span className="text-xs text-[#8d90a2] hover:text-[#dfe2f2] font-medium truncate max-w-[110px]">
                  {idea.author.name}
                </span>

                {idea.author.badge && (
                  <span className="text-[9px] bg-[#2962ff]/20 text-[#2962ff] font-bold px-1 rounded">
                    {idea.author.badge}
                  </span>
                )}

                {/* Social metrics */}
                <div className="ml-auto flex items-center gap-3 text-[#8d90a2]">
                  <button
                    onClick={(e) => onLikeIdea(idea.id, e)}
                    className={`flex items-center gap-1 text-xs transition-colors hover:text-white ${
                      idea.hasLiked ? 'text-[#2962ff] font-bold' : ''
                    }`}
                    title="Like this idea"
                  >
                    <ThumbsUp className={`w-3.5 h-3.5 ${idea.hasLiked ? 'fill-[#2962ff]' : ''}`} />
                    <span className="font-mono">{idea.likes >= 1000 ? `${(idea.likes / 1000).toFixed(1)}k` : idea.likes}</span>
                  </button>

                  <span className="flex items-center gap-1 text-xs" title="Comments">
                    <MessageSquare className="w-3.5 h-3.5" />
                    <span className="font-mono">{idea.commentsCount}</span>
                  </span>
                </div>
              </div>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
};
