export type MarketCategory = 'all' | 'indices' | 'crypto' | 'forex' | 'commodities' | 'stocks';

export interface MarketTicker {
  id: string;
  symbol: string;
  name: string;
  category: MarketCategory;
  price: number;
  change: number; // percentage
  changeAmount: number;
  formattedPrice: string;
  trend: 'bullish' | 'bearish' | 'neutral';
  high24h: number;
  low24h: number;
  volume: string;
  sparkline: number[];
}

export type IdeaDirection = 'LONG' | 'SHORT' | 'EDUCATIONAL';

export interface IdeaComment {
  id: string;
  author: string;
  avatar: string;
  timeAgo: string;
  text: string;
  likes: number;
}

export interface CommunityIdea {
  id: string;
  title: string;
  description?: string;
  direction: IdeaDirection;
  symbol: string;
  timeframe: string;
  chartImage: string;
  author: {
    name: string;
    avatar: string;
    badge?: string;
    followers?: string;
  };
  likes: number;
  commentsCount: number;
  hasLiked?: boolean;
  publishedAt: string;
  tags: string[];
  comments: IdeaComment[];
  targetPrice?: string;
  stopLoss?: string;
  entryPrice?: string;
}

export interface CandleData {
  time: string;
  open: number;
  high: number;
  low: number;
  close: number;
  volume: number;
}
