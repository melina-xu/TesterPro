import { MarketTicker, CommunityIdea, CandleData } from '../types';

export const INITIAL_TICKERS: MarketTicker[] = [
  {
    id: 'spx',
    symbol: 'S&P 500',
    name: 'S&P 500 Index',
    category: 'indices',
    price: 5254.35,
    change: 0.85,
    changeAmount: 44.3,
    formattedPrice: '5,254.35',
    trend: 'bullish',
    high24h: 5262.1,
    low24h: 5210.0,
    volume: '2.84B',
    sparkline: [5210, 5225, 5218, 5235, 5240, 5250, 5254.35],
  },
  {
    id: 'ndx',
    symbol: 'Nasdaq 100',
    name: 'Nasdaq 100 Index',
    category: 'indices',
    price: 18332.10,
    change: 1.12,
    changeAmount: 203.1,
    formattedPrice: '18,332.10',
    trend: 'bullish',
    high24h: 18390.5,
    low24h: 18120.0,
    volume: '4.12B',
    sparkline: [18120, 18190, 18230, 18280, 18310, 18332.1],
  },
  {
    id: 'btcusd',
    symbol: 'BTCUSD',
    name: 'Bitcoin / US Dollar',
    category: 'crypto',
    price: 64210.50,
    change: -2.34,
    changeAmount: -1540.0,
    formattedPrice: '64,210.50',
    trend: 'bearish',
    high24h: 66400.0,
    low24h: 63800.0,
    volume: '$28.4B',
    sparkline: [66200, 65800, 65100, 64900, 64400, 64210.5],
  },
  {
    id: 'gold',
    symbol: 'GOLD',
    name: 'Gold Spot / US Dollar',
    category: 'commodities',
    price: 2345.80,
    change: 0.45,
    changeAmount: 10.5,
    formattedPrice: '2,345.80',
    trend: 'bullish',
    high24h: 2355.0,
    low24h: 2330.2,
    volume: '185K oz',
    sparkline: [2332, 2338, 2341, 2339, 2344, 2345.8],
  },
  {
    id: 'usoil',
    symbol: 'USOIL',
    name: 'Crude Oil WTI',
    category: 'commodities',
    price: 83.15,
    change: -1.05,
    changeAmount: -0.88,
    formattedPrice: '83.15',
    trend: 'bearish',
    high24h: 84.6,
    low24h: 82.8,
    volume: '340K bbl',
    sparkline: [84.5, 84.1, 83.8, 83.4, 83.2, 83.15],
  },
  {
    id: 'dxy',
    symbol: 'DXY',
    name: 'US Dollar Index',
    category: 'forex',
    price: 104.50,
    change: 0.00,
    changeAmount: 0.0,
    formattedPrice: '104.50',
    trend: 'neutral',
    high24h: 104.75,
    low24h: 104.3,
    volume: 'Global',
    sparkline: [104.45, 104.52, 104.48, 104.55, 104.49, 104.5],
  },
  {
    id: 'nvda',
    symbol: 'NVDA',
    name: 'NVIDIA Corporation',
    category: 'stocks',
    price: 128.45,
    change: 3.42,
    changeAmount: 4.25,
    formattedPrice: '128.45',
    trend: 'bullish',
    high24h: 130.1,
    low24h: 124.8,
    volume: '58.2M',
    sparkline: [124.5, 125.8, 126.9, 127.4, 128.45],
  },
  {
    id: 'ethusd',
    symbol: 'ETHUSD',
    name: 'Ethereum / US Dollar',
    category: 'crypto',
    price: 3480.20,
    change: -1.18,
    changeAmount: -41.5,
    formattedPrice: '3,480.20',
    trend: 'bearish',
    high24h: 3560.0,
    low24h: 3420.0,
    volume: '$14.2B',
    sparkline: [3550, 3530, 3500, 3470, 3480.2],
  },
  {
    id: 'aapl',
    symbol: 'AAPL',
    name: 'Apple Inc.',
    category: 'stocks',
    price: 228.60,
    change: 0.72,
    changeAmount: 1.63,
    formattedPrice: '228.60',
    trend: 'bullish',
    high24h: 229.4,
    low24h: 226.5,
    volume: '42.1M',
    sparkline: [226.8, 227.1, 227.9, 228.3, 228.6],
  },
  {
    id: 'eurusd',
    symbol: 'EURUSD',
    name: 'Euro / US Dollar',
    category: 'forex',
    price: 1.0842,
    change: 0.15,
    changeAmount: 0.0016,
    formattedPrice: '1.0842',
    trend: 'bullish',
    high24h: 1.0865,
    low24h: 1.082,
    volume: 'Interbank',
    sparkline: [1.0825, 1.083, 1.0838, 1.0842],
  }
];

export const INITIAL_IDEAS: CommunityIdea[] = [
  {
    id: 'idea-1',
    title: 'NVIDIA breakout incoming? Key levels to watch before earnings.',
    description: 'NVIDIA has been consolidating in an ascending wedge structure just beneath its previous all-time high resistance zone. With data center revenue acceleration and upcoming Q3 earnings commentary, we anticipate a confirmed breakout above the $130 level targeting $145+. Look for volume expansion on 1h candles.',
    direction: 'LONG',
    symbol: 'NVDA',
    timeframe: '1h',
    chartImage: 'https://lh3.googleusercontent.com/aida-public/AB6AXuAZwQfkywph7RGjPPUbnKDNTtZL2mbBIcLty6Sd4rwgexDIv-IoyLpCWB8-iH_ZksDAv2CA6ZEPANPhGn5kwgu_qss7-4ePyLO40gpvNPpAYPef0MiNj7Etnrnq6rT8xhMQlB2g9SrtTb39xO8ZaZdstwghkSS_fiK6LTvQE2kaxwNkWqM91FEHeXmWKla70z3zeku_664ndSWd-7mBKwKNiOBnXL0U-hoa4RxKfA2xOiFxKDdOZutV',
    author: {
      name: 'CryptoNinja_99',
      avatar: 'https://lh3.googleusercontent.com/aida-public/AB6AXuBQMX-IX5tVkbVq39PKGRipkSFIhMrJFuPUK2UFJoeFHomzCzY7hHik4x7ZDrw0aKFQfcHnEmEu32b2VMTL5apjMx1BCtYobWN0bw0UXsUq1IxBa_rbyVGVkWxigJ43BXfbibSTvqnRmIHuqIqirrP6bO0nL8UJ7zuOcT6ZUPbdJE-OZVWaM6dWjYIYXRxC5bIcdsVdE8-bm3jH1fGEw97-JZGKCg9s72dkF5I5qM5eLqbfIh96WoNg',
      badge: 'PRO+',
      followers: '14.2k'
    },
    likes: 452,
    commentsCount: 89,
    publishedAt: '2 hours ago',
    tags: ['Breakout', 'Semiconductors', 'EarningsPlay', 'AI'],
    entryPrice: '$126.80',
    targetPrice: '$144.00',
    stopLoss: '$121.50',
    comments: [
      {
        id: 'c1',
        author: 'AlphaTrader_SF',
        avatar: 'https://lh3.googleusercontent.com/aida-public/AB6AXuC6JmRammZJC7lpUYk8g1XbneFWznkfE91eh9E4kK1spHEO5Qj2BdB6xFG63iHmgM4Gau5zMf6B0XKBvU4nTp0D1X9W8VCm8OzKVjRq1EwhxqN6_tm5dCgH10yZwzE6htL0TbEdAmriXYMvtmTDOlcIL_jO3dIOyBmCV9QGVKA6F-gnQut6ETvcixrJRMC11uqKDoAHm8HSfCdw73Kr-LQW55LRZy3N-IembO5BRPlJn7h5WInrWpLk',
        timeAgo: '1 hour ago',
        text: 'Great chart setup! The RSI divergence on the 4H also matches your 1H trendline test. Watching for confirmation at the open.',
        likes: 18
      },
      {
        id: 'c2',
        author: 'QuantDesk',
        avatar: 'https://lh3.googleusercontent.com/aida-public/AB6AXuAI6GdcDfHT0-E4a-qDniQAPJf7zcOFS3kTZlC4ohFqhRxrjfG0GRJ9_gzqkxdNSV0i70SkkDJqrarvQYCe2L3K74tOfQtLP7B0ejXe5SwSnZjyvuud_nSpUjcb3U0y4ZYKTSmQEEywbQXjjewGjvAJ9WooKPNmdWSHsTFEZdEepitG5F7K5ZCMVGX_wDez2d2WQdWFEcpd_zV2gtYNgVpZco00WqIZmdXwf_oieSFf1OCkvgx_Pw-c',
        timeAgo: '45 mins ago',
        text: 'Options flow indicates high call volume on the $135 strike for this Friday. Institutional bias remains heavily skewed bullish.',
        likes: 24
      }
    ]
  },
  {
    id: 'idea-2',
    title: 'Gold rejecting major resistance zone. Macro headwinds building.',
    description: 'XAUUSD touched the 0.786 Fibonacci extension and printed a strong bearish rejection pin-bar on the daily timeframe. Real yields are edging upward following hawkish remarks from central bank policy makers. Looking for a healthy pullback toward the $2,290 support band before long-term trend continuation.',
    direction: 'SHORT',
    symbol: 'XAUUSD',
    timeframe: '1D',
    chartImage: 'https://lh3.googleusercontent.com/aida-public/AB6AXuA0kQ86bOQY4_3huqDcAEAizwr65W4snIWti5yv9PSMY2g5fOvkUoAnrldGbAVIk0ia4hU-Jg7BNPf0cuWTeKVv88ITzgXV2350qB4P_GdGBF6EHvV2ca5krk3HM9unOa6px1Qti2f7zmn_4GVEjPflIkj5-9_9umFhdjOgFZAoHxQWLFU9lLtcnKuU4sZZiWmWAjNLV9nkczzu8UlIdaduUQXE0wIvmU4c7cJ9c3cjQMMbbH-VvOcT',
    author: {
      name: 'MacroMaster',
      avatar: 'https://lh3.googleusercontent.com/aida-public/AB6AXuC6JmRammZJC7lpUYk8g1XbneFWznkfE91eh9E4kK1spHEO5Qj2BdB6xFG63iHmgM4Gau5zMf6B0XKBvU4nTp0D1X9W8VCm8OzKVjRq1EwhxqN6_tm5dCgH10yZwzE6htL0TbEdAmriXYMvtmTDOlcIL_jO3dIOyBmCV9QGVKA6F-gnQut6ETvcixrJRMC11uqKDoAHm8HSfCdw73Kr-LQW55LRZy3N-IembO5BRPlJn7h5WInrWpLk',
      badge: 'TOP AUTHOR',
      followers: '48.9k'
    },
    likes: 1240,
    commentsCount: 304,
    publishedAt: '5 hours ago',
    tags: ['Gold', 'Macro', 'Fibonacci', 'Commodities'],
    entryPrice: '$2,352.00',
    targetPrice: '$2,290.00',
    stopLoss: '$2,374.00',
    comments: [
      {
        id: 'c3',
        author: 'BullionKing',
        avatar: 'https://lh3.googleusercontent.com/aida-public/AB6AXuBQMX-IX5tVkbVq39PKGRipkSFIhMrJFuPUK2UFJoeFHomzCzY7hHik4x7ZDrw0aKFQfcHnEmEu32b2VMTL5apjMx1BCtYobWN0bw0UXsUq1IxBa_rbyVGVkWxigJ43BXfbibSTvqnRmIHuqIqirrP6bO0nL8UJ7zuOcT6ZUPbdJE-OZVWaM6dWjYIYXRxC5bIcdsVdE8-bm3jH1fGEw97-JZGKCg9s72dkF5I5qM5eLqbfIh96WoNg',
        timeAgo: '3 hours ago',
        text: 'Central bank buying in Asia is still at record highs. Pullbacks might be shallow, but $2300 is definitely the key test.',
        likes: 31
      }
    ]
  },
  {
    id: 'idea-3',
    title: 'How to read order book depth for scalping futures.',
    description: 'Educational guide breaking down Level 2 DOM (Depth of Market) heatmaps, bid-ask imbalances, liquidity spoofing detection, and absorption behavior at key VWAP levels for intraday index scalpers. Master identifying institutional footprints before retail stops get swept.',
    direction: 'EDUCATIONAL',
    symbol: 'ES1!',
    timeframe: 'TICK',
    chartImage: 'https://lh3.googleusercontent.com/aida-public/AB6AXuA33Mx1U708F8xjRmp9jLrb4MUAJ_OnOgy3DeH24_FzZyq0858bHGsXVswvv3SI48zl6uE9J3nCgMEb6_LDk0udpTEAI1YCD6Tqb71ux_dt8u668xXF0QYSK-hOVgb4tNhGb5-NFRTDXP8mijY9NBIHsMnT4taYZ9f-jN5Bzu-vw8Z_CijAUocvkIRvNQKnrqdaW5uSaQzoHg159I3pzF0n3vJJ2ELwQMWqEqm6FR83QgAr9LTp84Mg',
    author: {
      name: 'QuantDesk',
      avatar: 'https://lh3.googleusercontent.com/aida-public/AB6AXuAI6GdcDfHT0-E4a-qDniQAPJf7zcOFS3kTZlC4ohFqhRxrjfG0GRJ9_gzqkxdNSV0i70SkkDJqrarvQYCe2L3K74tOfQtLP7B0ejXe5SwSnZjyvuud_nSpUjcb3U0y4ZYKTSmQEEywbQXjjewGjvAJ9WooKPNmdWSHsTFEZdEepitG5F7K5ZCMVGX_wDez2d2WQdWFEcpd_zV2gtYNgVpZco00WqIZmdXwf_oieSFf1OCkvgx_Pw-c',
      badge: 'EDUCATOR',
      followers: '32.1k'
    },
    likes: 890,
    commentsCount: 145,
    publishedAt: '8 hours ago',
    tags: ['OrderFlow', 'Level2', 'Futures', 'Scalping', 'Education'],
    comments: [
      {
        id: 'c4',
        author: 'TapeReader_Pro',
        avatar: 'https://lh3.googleusercontent.com/aida-public/AB6AXuC6JmRammZJC7lpUYk8g1XbneFWznkfE91eh9E4kK1spHEO5Qj2BdB6xFG63iHmgM4Gau5zMf6B0XKBvU4nTp0D1X9W8VCm8OzKVjRq1EwhxqN6_tm5dCgH10yZwzE6htL0TbEdAmriXYMvtmTDOlcIL_jO3dIOyBmCV9QGVKA6F-gnQut6ETvcixrJRMC11uqKDoAHm8HSfCdw73Kr-LQW55LRZy3N-IembO5BRPlJn7h5WInrWpLk',
        timeAgo: '4 hours ago',
        text: 'This is the most lucid breakdown of passive vs active absorption I have read this month. Thank you for this gem!',
        likes: 47
      }
    ]
  },
  {
    id: 'idea-4',
    title: 'Bitcoin Halving cycle re-accumulation phase nearing completion.',
    description: 'Historical post-halving fractal analysis shows the 150-day consolidation band is completing right on schedule. On-chain metrics reveal long-term holder supply locked up at multi-year highs. Next macro target sits in the $78k-$84k zone.',
    direction: 'LONG',
    symbol: 'BTCUSD',
    timeframe: '1W',
    chartImage: 'https://lh3.googleusercontent.com/aida-public/AB6AXuAZwQfkywph7RGjPPUbnKDNTtZL2mbBIcLty6Sd4rwgexDIv-IoyLpCWB8-iH_ZksDAv2CA6ZEPANPhGn5kwgu_qss7-4ePyLO40gpvNPpAYPef0MiNj7Etnrnq6rT8xhMQlB2g9SrtTb39xO8ZaZdstwghkSS_fiK6LTvQE2kaxwNkWqM91FEHeXmWKla70z3zeku_664ndSWd-7mBKwKNiOBnXL0U-hoa4RxKfA2xOiFxKDdOZutV',
    author: {
      name: 'CryptoNinja_99',
      avatar: 'https://lh3.googleusercontent.com/aida-public/AB6AXuBQMX-IX5tVkbVq39PKGRipkSFIhMrJFuPUK2UFJoeFHomzCzY7hHik4x7ZDrw0aKFQfcHnEmEu32b2VMTL5apjMx1BCtYobWN0bw0UXsUq1IxBa_rbyVGVkWxigJ43BXfbibSTvqnRmIHuqIqirrP6bO0nL8UJ7zuOcT6ZUPbdJE-OZVWaM6dWjYIYXRxC5bIcdsVdE8-bm3jH1fGEw97-JZGKCg9s72dkF5I5qM5eLqbfIh96WoNg',
      badge: 'PRO+',
      followers: '14.2k'
    },
    likes: 672,
    commentsCount: 118,
    publishedAt: '12 hours ago',
    tags: ['Bitcoin', 'Crypto', 'Halving', 'Macro'],
    entryPrice: '$63,500',
    targetPrice: '$82,000',
    stopLoss: '$58,000',
    comments: []
  },
  {
    id: 'idea-5',
    title: 'EUR/USD Double Top at key 1.0900 psychological resistance.',
    description: 'ECB rate expectations are softening relative to Fed resilience. The rejection at 1.0900 completes an intraday double top pattern. Watching for breakdown below neckline at 1.0820.',
    direction: 'SHORT',
    symbol: 'EURUSD',
    timeframe: '4h',
    chartImage: 'https://lh3.googleusercontent.com/aida-public/AB6AXuA0kQ86bOQY4_3huqDcAEAizwr65W4snIWti5yv9PSMY2g5fOvkUoAnrldGbAVIk0ia4hU-Jg7BNPf0cuWTeKVv88ITzgXV2350qB4P_GdGBF6EHvV2ca5krk3HM9unOa6px1Qti2f7zmn_4GVEjPflIkj5-9_9umFhdjOgFZAoHxQWLFU9lLtcnKuU4sZZiWmWAjNLV9nkczzu8UlIdaduUQXE0wIvmU4c7cJ9c3cjQMMbbH-VvOcT',
    author: {
      name: 'MacroMaster',
      avatar: 'https://lh3.googleusercontent.com/aida-public/AB6AXuC6JmRammZJC7lpUYk8g1XbneFWznkfE91eh9E4kK1spHEO5Qj2BdB6xFG63iHmgM4Gau5zMf6B0XKBvU4nTp0D1X9W8VCm8OzKVjRq1EwhxqN6_tm5dCgH10yZwzE6htL0TbEdAmriXYMvtmTDOlcIL_jO3dIOyBmCV9QGVKA6F-gnQut6ETvcixrJRMC11uqKDoAHm8HSfCdw73Kr-LQW55LRZy3N-IembO5BRPlJn7h5WInrWpLk',
      badge: 'TOP AUTHOR',
      followers: '48.9k'
    },
    likes: 310,
    commentsCount: 42,
    publishedAt: '1 day ago',
    tags: ['Forex', 'EURUSD', 'TechnicalAnalysis'],
    entryPrice: '1.0880',
    targetPrice: '1.0740',
    stopLoss: '1.0935',
    comments: []
  }
];

export function generateCandles(basePrice: number, count: number = 40, volatility: number = 0.012): CandleData[] {
  const candles: CandleData[] = [];
  let currentPrice = basePrice * 0.95;
  const now = Date.now();
  const stepMs = 3600 * 1000; // 1 hour step

  for (let i = count; i >= 0; i--) {
    const time = new Date(now - i * stepMs).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
    const delta = (Math.random() - 0.48) * currentPrice * volatility;
    const open = currentPrice;
    const close = +(open + delta).toFixed(2);
    const high = +(Math.max(open, close) + Math.random() * currentPrice * volatility * 0.7).toFixed(2);
    const low = +(Math.min(open, close) - Math.random() * currentPrice * volatility * 0.7).toFixed(2);
    const volume = Math.floor(Math.random() * 8000 + 2000);

    candles.push({
      time,
      open,
      high,
      low,
      close,
      volume,
    });
    currentPrice = close;
  }
  return candles;
}
