import React, { useState } from 'react';
import {
  X,
  ThumbsUp,
  MessageSquare,
  Share2,
  Bookmark,
  TrendingUp,
  TrendingDown,
  Minus,
  Send,
  Sparkles,
  ShieldAlert,
  Target,
  Clock,
  Check,
} from 'lucide-react';
import { CommunityIdea, IdeaComment } from '../types';

interface IdeaDetailModalProps {
  idea: CommunityIdea;
  onClose: () => void;
  onLike: (id: string) => void;
  onAddComment: (ideaId: string, text: string) => void;
}

export const IdeaDetailModal: React.FC<IdeaDetailModalProps> = ({
  idea,
  onClose,
  onLike,
  onAddComment,
}) => {
  const [commentText, setCommentText] = useState('');
  const [copiedLink, setCopiedLink] = useState(false);
  const [isSaved, setIsSaved] = useState(false);

  const handleSubmitComment = (e: React.FormEvent) => {
    e.preventDefault();
    if (!commentText.trim()) return;
    onAddComment(idea.id, commentText.trim());
    setCommentText('');
  };

  const handleShare = () => {
    navigator.clipboard?.writeText(window.location.href);
    setCopiedLink(true);
    setTimeout(() => setCopiedLink(false), 2000);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-2 sm:p-4 bg-black/85 backdrop-blur-md">
      <div
        id="idea-detail-modal"
        className="bg-[#171b26] border border-[#2a2e39] rounded-2xl w-full max-w-4xl max-h-[90vh] flex flex-col shadow-2xl overflow-hidden"
      >
        {/* Modal Header */}
        <div className="flex items-center justify-between px-6 py-4 border-b border-[#2a2e39] bg-[#1e222d]">
          <div className="flex items-center gap-3">
            <img
              src={idea.author.avatar}
              alt={idea.author.name}
              referrerPolicy="no-referrer"
              className="w-10 h-10 rounded-full object-cover border border-[#2a2e39]"
            />
            <div>
              <div className="flex items-center gap-2">
                <span className="font-bold text-sm text-[#dfe2f2]">{idea.author.name}</span>
                {idea.author.badge && (
                  <span className="text-[10px] bg-[#2962ff]/20 text-[#2962ff] font-bold px-1.5 py-0.5 rounded">
                    {idea.author.badge}
                  </span>
                )}
                <span className="text-xs text-[#8d90a2]">{idea.author.followers} followers</span>
              </div>
              <div className="text-xs text-[#8d90a2] flex items-center gap-2">
                <span>Published {idea.publishedAt}</span>
                <span>•</span>
                <span className="font-mono text-[#dfe2f2]">{idea.symbol} ({idea.timeframe})</span>
              </div>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <button
              onClick={() => setIsSaved(!isSaved)}
              className={`p-2 rounded-lg border border-[#2a2e39] hover:bg-[#262a35] transition-colors cursor-pointer ${
                isSaved ? 'text-[#2962ff] bg-[#2962ff]/10' : 'text-[#8d90a2]'
              }`}
              title="Save to watchlist"
            >
              <Bookmark className="w-4 h-4" />
            </button>
            <button
              onClick={handleShare}
              className="p-2 rounded-lg border border-[#2a2e39] text-[#8d90a2] hover:text-white hover:bg-[#262a35] transition-colors cursor-pointer flex items-center gap-1 text-xs"
            >
              {copiedLink ? <Check className="w-4 h-4 text-[#089981]" /> : <Share2 className="w-4 h-4" />}
              {copiedLink && <span>Copied</span>}
            </button>
            <button
              onClick={onClose}
              className="p-2 text-[#8d90a2] hover:text-white hover:bg-[#262a35] rounded-lg transition-colors ml-2 cursor-pointer"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Modal Scrollable Content */}
        <div className="flex-1 overflow-y-auto p-6 space-y-6">
          {/* Idea Title & Direction Badge */}
          <div className="flex flex-wrap items-start justify-between gap-3">
            <h1 className="text-xl sm:text-2xl font-bold text-[#dfe2f2] font-['Hanken_Grotesk'] leading-snug max-w-2xl">
              {idea.title}
            </h1>

            <div>
              {idea.direction === 'LONG' ? (
                <span className="bg-[#089981]/20 border border-[#089981]/40 text-[#089981] font-bold text-xs px-3 py-1 rounded-full flex items-center gap-1.5 font-mono">
                  <TrendingUp className="w-3.5 h-3.5" /> LONG SETUP
                </span>
              ) : idea.direction === 'SHORT' ? (
                <span className="bg-[#f23645]/20 border border-[#f23645]/40 text-[#f23645] font-bold text-xs px-3 py-1 rounded-full flex items-center gap-1.5 font-mono">
                  <TrendingDown className="w-3.5 h-3.5" /> SHORT SETUP
                </span>
              ) : (
                <span className="bg-[#2a2e39] text-[#b2b5be] font-bold text-xs px-3 py-1 rounded-full flex items-center gap-1.5 font-mono">
                  <Minus className="w-3.5 h-3.5" /> EDUCATIONAL
                </span>
              )}
            </div>
          </div>

          {/* Trade Parameters Summary Card */}
          {(idea.entryPrice || idea.targetPrice || idea.stopLoss) && (
            <div className="grid grid-cols-3 gap-3 p-3.5 rounded-xl bg-[#1e222d] border border-[#2a2e39] font-mono text-xs">
              <div>
                <div className="text-[#8d90a2] mb-1">Entry Zone</div>
                <div className="text-white font-bold">{idea.entryPrice || 'Market Open'}</div>
              </div>
              <div>
                <div className="text-[#8d90a2] mb-1">Target Price</div>
                <div className="text-[#089981] font-bold">{idea.targetPrice || 'Open Target'}</div>
              </div>
              <div>
                <div className="text-[#8d90a2] mb-1">Stop Loss</div>
                <div className="text-[#f23645] font-bold">{idea.stopLoss || 'Trailing'}</div>
              </div>
            </div>
          )}

          {/* Large High-Res Chart Image */}
          <div className="w-full rounded-xl overflow-hidden border border-[#2a2e39] bg-[#0f131e] shadow-xl">
            <img
              src={idea.chartImage}
              alt={idea.title}
              referrerPolicy="no-referrer"
              className="w-full h-auto object-cover max-h-[460px]"
            />
          </div>

          {/* Description / Full Analysis */}
          <div className="space-y-3">
            <h3 className="text-sm font-bold uppercase tracking-wider text-[#8d90a2] font-mono">
              Technical Rationale & Strategy
            </h3>
            <p className="text-sm sm:text-base text-[#c3c5d8] leading-relaxed whitespace-pre-line">
              {idea.description}
            </p>
          </div>

          {/* Tags */}
          <div className="flex flex-wrap items-center gap-2 pt-2">
            {idea.tags.map((tag) => (
              <span
                key={tag}
                className="bg-[#262a35] hover:bg-[#313441] text-[#8d90a2] hover:text-[#dfe2f2] text-xs font-mono px-2.5 py-1 rounded-lg border border-[#2a2e39] cursor-pointer transition-colors"
              >
                #{tag}
              </span>
            ))}
          </div>

          {/* Social Actions Row */}
          <div className="flex items-center justify-between py-4 border-y border-[#2a2e39]">
            <button
              onClick={() => onLike(idea.id)}
              className={`flex items-center gap-2 px-4 py-2 rounded-xl text-sm font-semibold transition-all cursor-pointer ${
                idea.hasLiked
                  ? 'bg-[#2962ff] text-white shadow-lg shadow-[#2962ff]/25'
                  : 'bg-[#1e222d] text-[#b2b5be] hover:text-white hover:bg-[#262a35]'
              }`}
            >
              <ThumbsUp className={`w-4 h-4 ${idea.hasLiked ? 'fill-white' : ''}`} />
              <span>Boost Idea ({idea.likes})</span>
            </button>

            <div className="text-xs text-[#8d90a2] font-mono">
              {idea.commentsCount} Community Replies
            </div>
          </div>

          {/* Comments Section */}
          <div className="space-y-4 pt-2">
            <h3 className="text-sm font-bold text-[#dfe2f2] uppercase tracking-wider font-mono">
              Trader Discussion
            </h3>

            {/* Add Comment Input */}
            <form onSubmit={handleSubmitComment} className="flex gap-2">
              <input
                type="text"
                value={commentText}
                onChange={(e) => setCommentText(e.target.value)}
                placeholder="Share your perspective or ask author..."
                className="flex-1 bg-[#1e222d] border border-[#2a2e39] focus:border-[#2962ff] rounded-xl px-4 py-2.5 text-xs sm:text-sm text-[#dfe2f2] placeholder-[#8d90a2] outline-none"
              />
              <button
                type="submit"
                disabled={!commentText.trim()}
                className="px-4 py-2.5 bg-[#2962ff] hover:brightness-110 disabled:opacity-50 text-white rounded-xl text-xs sm:text-sm font-semibold flex items-center gap-1.5 transition-all cursor-pointer"
              >
                <Send className="w-4 h-4" />
                <span className="hidden sm:inline">Post</span>
              </button>
            </form>

            {/* Comment List */}
            <div className="space-y-3">
              {idea.comments && idea.comments.length > 0 ? (
                idea.comments.map((comment) => (
                  <div
                    key={comment.id}
                    className="p-3.5 rounded-xl bg-[#1e222d] border border-[#2a2e39] space-y-1.5"
                  >
                    <div className="flex items-center justify-between text-xs">
                      <div className="flex items-center gap-2">
                        <img
                          src={comment.avatar}
                          alt={comment.author}
                          referrerPolicy="no-referrer"
                          className="w-5 h-5 rounded-full object-cover"
                        />
                        <span className="font-bold text-[#dfe2f2]">{comment.author}</span>
                        <span className="text-[#8d90a2]">{comment.timeAgo}</span>
                      </div>
                      <span className="text-[#8d90a2] flex items-center gap-1 text-[11px]">
                        <ThumbsUp className="w-3 h-3" /> {comment.likes}
                      </span>
                    </div>
                    <p className="text-xs sm:text-sm text-[#c3c5d8] pl-7">{comment.text}</p>
                  </div>
                ))
              ) : (
                <p className="text-xs text-[#8d90a2] italic">Be the first to reply to this trade idea.</p>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
