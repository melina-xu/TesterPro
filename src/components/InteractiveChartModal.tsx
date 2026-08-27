import React, { useState, useEffect, useRef, useMemo } from 'react';
import {
  X,
  Maximize2,
  TrendingUp,
  TrendingDown,
  BarChart2,
  Sliders,
  Play,
  Pause,
  Plus,
  Minus,
  Layers,
  Sparkles,
  DollarSign,
  Activity,
  Compass,
  Volume2,
  CheckCircle,
  Bell,
  Trash2,
  Camera,
  PenTool,
  Move,
  Hash,
  Share2,
} from 'lucide-react';
import { MarketTicker, CandleData } from '../types';
import { generateCandles } from '../data/mockData';

interface InteractiveChartModalProps {
  ticker: MarketTicker;
  onClose: () => void;
  onOpenTradeSetup?: () => void;
  appliedScript?: string | null;
}

export const InteractiveChartModal: React.FC<InteractiveChartModalProps> = ({
  ticker,
  onClose,
  onOpenTradeSetup,
  appliedScript,
}) => {
  const [timeframe, setTimeframe] = useState<string>('1h');
  const [chartType, setChartType] = useState<'candlestick' | 'area' | 'line' | 'bars'>('candlestick');
  const [showEMA20, setShowEMA20] = useState<boolean>(true);
  const [showEMA50, setShowEMA50] = useState<boolean>(false);
  const [showEMA200, setShowEMA200] = useState<boolean>(false);
  const [showBollinger, setShowBollinger] = useState<boolean>(false);
  const [showFibonacci, setShowFibonacci] = useState<boolean>(false);
  const [showRSI, setShowRSI] = useState<boolean>(true);
  const [showVolume, setShowVolume] = useState<boolean>(true);
  const [isLiveActive, setIsLiveActive] = useState<boolean>(true);
  const [currentLivePrice, setCurrentLivePrice] = useState<number>(ticker.price);
  
  // Active drawing tool
  const [activeTool, setActiveTool] = useState<'crosshair' | 'trendline' | 'horizontal' | 'fibonacci' | 'brush'>('crosshair');
  const [drawnLines, setDrawnLines] = useState<{ id: string; type: string; price: number; label: string }[]>([]);

  // Price Alerts
  const [alerts, setAlerts] = useState<{ id: string; price: number; triggered: boolean; condition: 'ABOVE' | 'BELOW' }[]>([
    { id: 'al-1', price: +(ticker.price * 1.02).toFixed(2), triggered: false, condition: 'ABOVE' },
    { id: 'al-2', price: +(ticker.price * 0.98).toFixed(2), triggered: false, condition: 'BELOW' },
  ]);
  const [newAlertPrice, setNewAlertPrice] = useState<string>(ticker.price.toFixed(2));
  const [alertSuccess, setAlertSuccess] = useState<string | null>(null);

  // Paper trading order state
  const [orderType, setOrderType] = useState<'BUY' | 'SELL'>('BUY');
  const [orderQuantity, setOrderQuantity] = useState<number>(1);
  const [takeProfit, setTakeProfit] = useState<string>((ticker.price * 1.05).toFixed(2));
  const [stopLoss, setStopLoss] = useState<string>((ticker.price * 0.96).toFixed(2));
  const [positions, setPositions] = useState<{
    id: string;
    type: 'BUY' | 'SELL';
    price: number;
    qty: number;
    tp: string;
    sl: string;
    pnl: number;
    time: string;
  }[]>([
    {
      id: 'pos-init',
      type: 'BUY',
      price: +(ticker.price * 0.992).toFixed(2),
      qty: 2,
      tp: (ticker.price * 1.06).toFixed(2),
      sl: (ticker.price * 0.96).toFixed(2),
      pnl: 0,
      time: '10:42 AM',
    },
  ]);
  const [orderSuccessMsg, setOrderSuccessMsg] = useState<string | null>(null);

  // Active terminal sub-tab: 'trade' | 'alerts' | 'depth' | 'pine'
  const [activeSideTab, setActiveSideTab] = useState<'trade' | 'alerts' | 'depth'>('trade');

  // Candles data
  const [candles, setCandles] = useState<CandleData[]>(() => generateCandles(ticker.price, 48));

  // Canvas ref for high-precision rendering
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const [hoveredCandle, setHoveredCandle] = useState<CandleData | null>(null);
  const [mousePos, setMousePos] = useState<{ x: number; y: number } | null>(null);

  // Live price tick simulator
  useEffect(() => {
    if (!isLiveActive) return;
    const interval = setInterval(() => {
      const deltaPercent = (Math.random() - 0.49) * 0.003;
      setCurrentLivePrice((prev) => {
        const next = +(prev * (1 + deltaPercent)).toFixed(2);
        setCandles((prevCandles) => {
          if (prevCandles.length === 0) return prevCandles;
          const lastIndex = prevCandles.length - 1;
          const lastCandle = { ...prevCandles[lastIndex] };
          lastCandle.close = next;
          lastCandle.high = Math.max(lastCandle.high, next);
          lastCandle.low = Math.min(lastCandle.low, next);
          lastCandle.volume += Math.floor(Math.random() * 15);
          return [...prevCandles.slice(0, lastIndex), lastCandle];
        });

        // Check alerts
        setAlerts((prevAlerts) =>
          prevAlerts.map((al) => {
            if (!al.triggered) {
              if (al.condition === 'ABOVE' && next >= al.price) {
                setAlertSuccess(`🚨 Price Alert: ${ticker.symbol} crossed ABOVE $${al.price}!`);
                return { ...al, triggered: true };
              }
              if (al.condition === 'BELOW' && next <= al.price) {
                setAlertSuccess(`🚨 Price Alert: ${ticker.symbol} crossed BELOW $${al.price}!`);
                return { ...al, triggered: true };
              }
            }
            return al;
          })
        );

        return next;
      });
    }, 1200);

    return () => clearInterval(interval);
  }, [isLiveActive, ticker.symbol]);

  // Regenerate when timeframe changes
  useEffect(() => {
    setCandles(generateCandles(ticker.price, 48));
  }, [timeframe, ticker.price]);

  // Recalculate PnL on position list
  const activePnL = useMemo(() => {
    return positions.reduce((acc, pos) => {
      const diff = pos.type === 'BUY' ? currentLivePrice - pos.price : pos.price - currentLivePrice;
      return acc + diff * pos.qty;
    }, 0);
  }, [positions, currentLivePrice]);

  // Draw chart on canvas
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    // Handle high DPI
    const dpr = window.devicePixelRatio || 1;
    const rect = canvas.getBoundingClientRect();
    canvas.width = rect.width * dpr;
    canvas.height = rect.height * dpr;
    ctx.scale(dpr, dpr);

    const width = rect.width;
    const height = rect.height;

    // Clear background - Obsidian Pro Dark
    ctx.fillStyle = '#131722';
    ctx.fillRect(0, 0, width, height);

    if (candles.length === 0) return;

    // Calculate price bounds
    const prices = candles.flatMap((c) => [c.low, c.high]);
    const minPrice = Math.min(...prices) * 0.997;
    const maxPrice = Math.max(...prices) * 1.003;
    const priceRange = maxPrice - minPrice || 1;

    const chartHeight = showRSI ? height * 0.72 : height * 0.88;
    const rsiTop = chartHeight + 15;
    const rsiHeight = height - rsiTop - 25;

    // Helper functions for coordinates
    const getX = (index: number) => {
      const paddingLeft = 12;
      const paddingRight = 75;
      const step = (width - paddingLeft - paddingRight) / (candles.length - 1);
      return paddingLeft + index * step;
    };

    const getY = (price: number) => {
      const paddingTop = 20;
      const plotHeight = chartHeight - paddingTop - 30;
      return paddingTop + (1 - (price - minPrice) / priceRange) * plotHeight;
    };

    // Draw Grid Lines (Pro crosshair background)
    ctx.strokeStyle = '#1e222d';
    ctx.lineWidth = 1;
    ctx.setLineDash([2, 4]);

    const gridLines = 6;
    for (let i = 0; i <= gridLines; i++) {
      const p = minPrice + (priceRange / gridLines) * i;
      const y = getY(p);
      ctx.beginPath();
      ctx.moveTo(0, y);
      ctx.lineTo(width - 70, y);
      ctx.stroke();

      // Right axis price labels
      ctx.fillStyle = '#8d90a2';
      ctx.font = '10px JetBrains Mono, monospace';
      ctx.textAlign = 'left';
      ctx.fillText(p.toFixed(2), width - 65, y + 3);
    }
    ctx.setLineDash([]);

    // Vertical time grid lines
    ctx.strokeStyle = '#1a1e29';
    const timeCols = 6;
    for (let i = 0; i <= timeCols; i++) {
      const idx = Math.floor((candles.length / timeCols) * i);
      if (idx < candles.length) {
        const x = getX(idx);
        ctx.beginPath();
        ctx.moveTo(x, 0);
        ctx.lineTo(x, chartHeight);
        ctx.stroke();

        ctx.fillStyle = '#5d606b';
        ctx.font = '9px JetBrains Mono, monospace';
        ctx.textAlign = 'center';
        ctx.fillText(candles[idx].time, x, chartHeight + 10);
      }
    }

    // Fibonacci Retracement Levels
    if (showFibonacci) {
      const highP = Math.max(...prices);
      const lowP = Math.min(...prices);
      const diffP = highP - lowP;
      const fibLevels = [
        { ratio: 1.0, color: '#f23645', label: '1.000 (High)' },
        { ratio: 0.786, color: '#f59e0b', label: '0.786' },
        { ratio: 0.618, color: '#089981', label: '0.618 (Golden)' },
        { ratio: 0.5, color: '#2962ff', label: '0.500 (Mid)' },
        { ratio: 0.382, color: '#089981', label: '0.382' },
        { ratio: 0.236, color: '#f59e0b', label: '0.236' },
        { ratio: 0.0, color: '#089981', label: '0.000 (Low)' },
      ];

      fibLevels.forEach((fib) => {
        const p = lowP + diffP * fib.ratio;
        const y = getY(p);
        ctx.strokeStyle = fib.color;
        ctx.lineWidth = 1;
        ctx.setLineDash([4, 4]);
        ctx.beginPath();
        ctx.moveTo(0, y);
        ctx.lineTo(width - 70, y);
        ctx.stroke();

        ctx.fillStyle = fib.color;
        ctx.font = '9px JetBrains Mono, monospace';
        ctx.fillText(`Fib ${fib.label} - $${p.toFixed(2)}`, 14, y - 3);
      });
      ctx.setLineDash([]);
    }

    // Draw Volume Profile / Bars
    if (showVolume) {
      const maxVol = Math.max(...candles.map((c) => c.volume)) || 1;
      const volMaxHeight = 55;
      candles.forEach((candle, idx) => {
        const x = getX(idx);
        const barH = (candle.volume / maxVol) * volMaxHeight;
        const y = chartHeight - barH - 10;
        const isUp = candle.close >= candle.open;
        ctx.fillStyle = isUp ? 'rgba(8, 153, 129, 0.35)' : 'rgba(242, 54, 69, 0.35)';
        ctx.fillRect(x - 3, y, 6, barH);
      });
    }

    // Helper EMA calculation
    const calculateEMA = (period: number) => {
      const k = 2 / (period + 1);
      let ema = candles[0].close;
      return candles.map((c, i) => {
        if (i === 0) return ema;
        ema = c.close * k + ema * (1 - k);
        return ema;
      });
    };

    // EMA 20
    if (showEMA20) {
      const ema20 = calculateEMA(12);
      ctx.beginPath();
      ctx.strokeStyle = '#2962ff';
      ctx.lineWidth = 1.5;
      ema20.forEach((val, idx) => {
        const x = getX(idx);
        const y = getY(val);
        if (idx === 0) ctx.moveTo(x, y);
        else ctx.lineTo(x, y);
      });
      ctx.stroke();
    }

    // EMA 50
    if (showEMA50) {
      const ema50 = calculateEMA(26);
      ctx.beginPath();
      ctx.strokeStyle = '#f59e0b';
      ctx.lineWidth = 1.5;
      ema50.forEach((val, idx) => {
        const x = getX(idx);
        const y = getY(val);
        if (idx === 0) ctx.moveTo(x, y);
        else ctx.lineTo(x, y);
      });
      ctx.stroke();
    }

    // EMA 200
    if (showEMA200) {
      const ema200 = calculateEMA(45);
      ctx.beginPath();
      ctx.strokeStyle = '#a855f7';
      ctx.lineWidth = 2;
      ema200.forEach((val, idx) => {
        const x = getX(idx);
        const y = getY(val);
        if (idx === 0) ctx.moveTo(x, y);
        else ctx.lineTo(x, y);
      });
      ctx.stroke();
    }

    // Bollinger Bands
    if (showBollinger) {
      const length = 14;
      const basis = candles.map((_, i, arr) => {
        const sub = arr.slice(Math.max(0, i - length + 1), i + 1);
        return sub.reduce((a, b) => a + b.close, 0) / sub.length;
      });

      const upper = basis.map((b) => b * 1.015);
      const lower = basis.map((b) => b * 0.985);

      // Upper band
      ctx.beginPath();
      ctx.strokeStyle = 'rgba(8, 153, 129, 0.6)';
      ctx.lineWidth = 1;
      upper.forEach((val, idx) => {
        const x = getX(idx);
        const y = getY(val);
        if (idx === 0) ctx.moveTo(x, y);
        else ctx.lineTo(x, y);
      });
      ctx.stroke();

      // Lower band
      ctx.beginPath();
      ctx.strokeStyle = 'rgba(242, 54, 69, 0.6)';
      ctx.lineWidth = 1;
      lower.forEach((val, idx) => {
        const x = getX(idx);
        const y = getY(val);
        if (idx === 0) ctx.moveTo(x, y);
        else ctx.lineTo(x, y);
      });
      ctx.stroke();
    }

    // Draw Candles or Area/Line
    if (chartType === 'candlestick') {
      candles.forEach((candle, idx) => {
        const x = getX(idx);
        const openY = getY(candle.open);
        const closeY = getY(candle.close);
        const highY = getY(candle.high);
        const lowY = getY(candle.low);
        const isUp = candle.close >= candle.open;
        const color = isUp ? '#089981' : '#f23645';

        // Candle Wick
        ctx.strokeStyle = color;
        ctx.lineWidth = 1.5;
        ctx.beginPath();
        ctx.moveTo(x, highY);
        ctx.lineTo(x, lowY);
        ctx.stroke();

        // Candle Body
        ctx.fillStyle = color;
        const bodyTop = Math.min(openY, closeY);
        const bodyHeight = Math.max(Math.abs(closeY - openY), 2);
        ctx.fillRect(x - 4, bodyTop, 8, bodyHeight);
      });
    } else if (chartType === 'area') {
      ctx.beginPath();
      candles.forEach((c, idx) => {
        const x = getX(idx);
        const y = getY(c.close);
        if (idx === 0) ctx.moveTo(x, y);
        else ctx.lineTo(x, y);
      });
      ctx.lineTo(getX(candles.length - 1), chartHeight - 10);
      ctx.lineTo(getX(0), chartHeight - 10);
      ctx.closePath();

      const gradient = ctx.createLinearGradient(0, 0, 0, chartHeight);
      gradient.addColorStop(0, 'rgba(41, 98, 255, 0.45)');
      gradient.addColorStop(1, 'rgba(41, 98, 255, 0.0)');
      ctx.fillStyle = gradient;
      ctx.fill();

      // Top line
      ctx.beginPath();
      ctx.strokeStyle = '#2962ff';
      ctx.lineWidth = 2;
      candles.forEach((c, idx) => {
        const x = getX(idx);
        const y = getY(c.close);
        if (idx === 0) ctx.moveTo(x, y);
        else ctx.lineTo(x, y);
      });
      ctx.stroke();
    } else if (chartType === 'bars') {
      candles.forEach((c, idx) => {
        const x = getX(idx);
        const oY = getY(c.open);
        const cY = getY(c.close);
        const hY = getY(c.high);
        const lY = getY(c.low);
        const isUp = c.close >= c.open;
        ctx.strokeStyle = isUp ? '#089981' : '#f23645';
        ctx.lineWidth = 1.5;

        // Vertical spine
        ctx.beginPath();
        ctx.moveTo(x, hY);
        ctx.lineTo(x, lY);
        ctx.stroke();

        // Left tick (open)
        ctx.beginPath();
        ctx.moveTo(x - 3, oY);
        ctx.lineTo(x, oY);
        ctx.stroke();

        // Right tick (close)
        ctx.beginPath();
        ctx.moveTo(x, cY);
        ctx.lineTo(x + 3, cY);
        ctx.stroke();
      });
    } else {
      // Line
      ctx.beginPath();
      ctx.strokeStyle = '#089981';
      ctx.lineWidth = 2;
      candles.forEach((c, idx) => {
        const x = getX(idx);
        const y = getY(c.close);
        if (idx === 0) ctx.moveTo(x, y);
        else ctx.lineTo(x, y);
      });
      ctx.stroke();
    }

    // User Drawn Horizontal Support/Resistance Lines
    drawnLines.forEach((line) => {
      const y = getY(line.price);
      ctx.strokeStyle = '#a855f7';
      ctx.lineWidth = 1.5;
      ctx.setLineDash([6, 3]);
      ctx.beginPath();
      ctx.moveTo(0, y);
      ctx.lineTo(width - 70, y);
      ctx.stroke();

      ctx.fillStyle = '#a855f7';
      ctx.font = '10px JetBrains Mono, monospace';
      ctx.fillText(`${line.label}: $${line.price.toFixed(2)}`, 14, y - 4);
    });
    ctx.setLineDash([]);

    // Active Live Price Tracker Tag (on right scale)
    const currentLiveY = getY(currentLivePrice);
    ctx.fillStyle = '#2962ff';
    ctx.fillRect(width - 68, currentLiveY - 9, 66, 18);
    ctx.fillStyle = '#ffffff';
    ctx.font = 'bold 10px JetBrains Mono, monospace';
    ctx.textAlign = 'center';
    ctx.fillText(currentLivePrice.toFixed(2), width - 35, currentLiveY + 4);

    // RSI Sub-chart
    if (showRSI) {
      ctx.strokeStyle = '#2a2e39';
      ctx.strokeRect(10, rsiTop, width - 75, rsiHeight);

      // Overbought 70 and Oversold 30 lines
      const y70 = rsiTop + rsiHeight * 0.3;
      const y30 = rsiTop + rsiHeight * 0.7;

      ctx.strokeStyle = '#313441';
      ctx.setLineDash([2, 2]);
      ctx.beginPath();
      ctx.moveTo(10, y70);
      ctx.lineTo(width - 65, y70);
      ctx.moveTo(10, y30);
      ctx.lineTo(width - 65, y30);
      ctx.stroke();
      ctx.setLineDash([]);

      ctx.fillStyle = '#8d90a2';
      ctx.font = '9px JetBrains Mono, monospace';
      ctx.fillText('70 OB', width - 60, y70 + 3);
      ctx.fillText('30 OS', width - 60, y30 + 3);
      ctx.fillText('RSI (14) - Oscillator', 15, rsiTop + 12);

      // Simulated RSI wave
      ctx.beginPath();
      ctx.strokeStyle = '#a855f7';
      ctx.lineWidth = 1.5;
      candles.forEach((_, idx) => {
        const x = getX(idx);
        const pseudoRsi = 50 + Math.sin(idx * 0.35) * 24;
        const y = rsiTop + (1 - pseudoRsi / 100) * rsiHeight;
        if (idx === 0) ctx.moveTo(x, y);
        else ctx.lineTo(x, y);
      });
      ctx.stroke();
    }

    // Crosshair & Tooltip
    if (mousePos) {
      ctx.strokeStyle = 'rgba(223, 226, 242, 0.45)';
      ctx.lineWidth = 1;
      ctx.setLineDash([3, 3]);

      // Vertical line
      ctx.beginPath();
      ctx.moveTo(mousePos.x, 0);
      ctx.lineTo(mousePos.x, height);
      ctx.stroke();

      // Horizontal line
      ctx.beginPath();
      ctx.moveTo(0, mousePos.y);
      ctx.lineTo(width - 70, mousePos.y);
      ctx.stroke();
      ctx.setLineDash([]);

      // Crosshair price tag on axis
      const cursorPrice = minPrice + (1 - mousePos.y / (chartHeight - 30)) * priceRange;
      if (cursorPrice >= minPrice && cursorPrice <= maxPrice) {
        ctx.fillStyle = '#313441';
        ctx.fillRect(width - 68, mousePos.y - 8, 66, 16);
        ctx.fillStyle = '#dfe2f2';
        ctx.font = '9px JetBrains Mono, monospace';
        ctx.textAlign = 'center';
        ctx.fillText(cursorPrice.toFixed(2), width - 35, mousePos.y + 4);
      }
    }
  }, [
    candles,
    chartType,
    showEMA20,
    showEMA50,
    showEMA200,
    showBollinger,
    showFibonacci,
    showRSI,
    showVolume,
    mousePos,
    drawnLines,
    currentLivePrice,
  ]);

  // Handle canvas mouse move
  const handleMouseMove = (e: React.MouseEvent<HTMLCanvasElement>) => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const rect = canvas.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    setMousePos({ x, y });

    const paddingLeft = 12;
    const paddingRight = 75;
    const step = (rect.width - paddingLeft - paddingRight) / (candles.length - 1);
    const index = Math.round((x - paddingLeft) / step);
    if (index >= 0 && index < candles.length) {
      setHoveredCandle(candles[index]);
    }
  };

  const handleMouseLeave = () => {
    setMousePos(null);
    setHoveredCandle(null);
  };

  // Handle Canvas Click to Draw Line
  const handleCanvasClick = (e: React.MouseEvent<HTMLCanvasElement>) => {
    if (activeTool === 'horizontal') {
      const canvas = canvasRef.current;
      if (!canvas) return;
      const rect = canvas.getBoundingClientRect();
      const y = e.clientY - rect.top;
      const prices = candles.flatMap((c) => [c.low, c.high]);
      const minPrice = Math.min(...prices) * 0.997;
      const maxPrice = Math.max(...prices) * 1.003;
      const priceRange = maxPrice - minPrice || 1;
      const chartHeight = showRSI ? rect.height * 0.72 : rect.height * 0.88;
      const price = +(minPrice + (1 - y / (chartHeight - 30)) * priceRange).toFixed(2);

      const newLine = {
        id: `line-${Date.now()}`,
        type: 'horizontal',
        price,
        label: `Key Level ${drawnLines.length + 1}`,
      };
      setDrawnLines([...drawnLines, newLine]);
      setActiveTool('crosshair');
    }
  };

  // Submit Paper Trade
  const handleExecuteTrade = () => {
    const newPos = {
      id: `order-${Date.now()}`,
      type: orderType,
      price: currentLivePrice,
      qty: orderQuantity,
      tp: takeProfit,
      sl: stopLoss,
      pnl: 0,
      time: new Date().toLocaleTimeString(),
    };
    setPositions([newPos, ...positions]);
    setOrderSuccessMsg(`Filled ${orderType} ${orderQuantity}x at $${currentLivePrice.toFixed(2)} with Bracket TP/SL.`);
    setTimeout(() => setOrderSuccessMsg(null), 3500);
  };

  // Close Position
  const handleClosePosition = (id: string) => {
    setPositions(positions.filter((p) => p.id !== id));
    setOrderSuccessMsg('Simulated position closed successfully.');
    setTimeout(() => setOrderSuccessMsg(null), 2500);
  };

  // Add Alert
  const handleCreateAlert = (e: React.FormEvent) => {
    e.preventDefault();
    const p = parseFloat(newAlertPrice);
    if (isNaN(p) || p <= 0) return;
    const cond = p >= currentLivePrice ? 'ABOVE' : 'BELOW';
    const newAl = {
      id: `alert-${Date.now()}`,
      price: p,
      triggered: false,
      condition: cond,
    };
    setAlerts([...alerts, newAl]);
    setAlertSuccess(`Alert armed: Trigger when ${ticker.symbol} crosses ${cond} $${p.toFixed(2)}`);
    setTimeout(() => setAlertSuccess(null), 3000);
  };

  const timeframes = ['1s', '1m', '5m', '15m', '1h', '4h', '1D', '1W'];

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-2 sm:p-4 bg-black/90 backdrop-blur-md">
      <div
        id="interactive-chart-modal"
        className="bg-[#131722] border border-[#2a2e39] rounded-2xl w-full max-w-7xl h-[94vh] max-h-[920px] flex flex-col shadow-2xl overflow-hidden"
      >
        {/* Top Professional Header Bar */}
        <div className="flex flex-wrap items-center justify-between px-4 py-2.5 bg-[#1e222d] border-b border-[#2a2e39] gap-3">
          {/* Symbol Info */}
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 rounded-lg bg-[#2962ff]/20 text-[#2962ff] flex items-center justify-center font-bold text-sm">
              <Activity className="w-4 h-4" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <span className="font-bold text-lg text-white font-['Hanken_Grotesk']">
                  {ticker.symbol}
                </span>
                <span className="text-xs text-[#8d90a2] hidden sm:inline">{ticker.name}</span>
                <span className="text-[10px] bg-[#2a2e39] text-[#b2b5be] px-1.5 py-0.5 rounded font-mono uppercase">
                  {ticker.category}
                </span>
                {appliedScript && (
                  <span className="text-[10px] bg-[#a855f7]/20 text-[#a855f7] border border-[#a855f7]/40 px-1.5 py-0.5 rounded font-mono flex items-center gap-1">
                    <Sparkles className="w-3 h-3" /> {appliedScript}
                  </span>
                )}
              </div>
              <div className="flex items-center gap-2 font-mono text-xs">
                <span className="text-white font-bold text-sm">${currentLivePrice.toFixed(2)}</span>
                <span
                  className={
                    ticker.change >= 0 ? 'text-[#089981] font-semibold' : 'text-[#f23645] font-semibold'
                  }
                >
                  {ticker.change >= 0 ? `+${ticker.change}%` : `${ticker.change}%`}
                </span>
                <span className="text-[#8d90a2] hidden md:inline">24h H: ${ticker.high24h}</span>
                <span className="text-[#8d90a2] hidden md:inline">24h L: ${ticker.low24h}</span>
                <span className="text-[#8d90a2] hidden lg:inline">Vol: {ticker.volume}</span>
              </div>
            </div>
          </div>

          {/* Timeframe & Chart Style Toolbar */}
          <div className="flex items-center gap-2 overflow-x-auto">
            {/* Timeframe Selector */}
            <div className="flex bg-[#131722] p-0.5 rounded-lg border border-[#2a2e39]">
              {timeframes.map((tf) => (
                <button
                  key={tf}
                  onClick={() => setTimeframe(tf)}
                  className={`px-2 py-1 text-xs font-mono rounded cursor-pointer transition-colors ${
                    timeframe === tf ? 'bg-[#2962ff] text-white font-bold' : 'text-[#8d90a2] hover:text-white'
                  }`}
                >
                  {tf}
                </button>
              ))}
            </div>

            {/* Chart Type */}
            <div className="hidden sm:flex bg-[#131722] p-0.5 rounded-lg border border-[#2a2e39]">
              {(['candlestick', 'bars', 'area', 'line'] as const).map((type) => (
                <button
                  key={type}
                  onClick={() => setChartType(type)}
                  className={`px-2 py-1 text-xs capitalize rounded cursor-pointer ${
                    chartType === type ? 'bg-[#262a35] text-white font-bold' : 'text-[#8d90a2]'
                  }`}
                >
                  {type === 'candlestick' ? 'Candles' : type}
                </button>
              ))}
            </div>

            {/* Live Feed Toggle */}
            <button
              onClick={() => setIsLiveActive(!isLiveActive)}
              className={`flex items-center gap-1 px-2.5 py-1 text-xs rounded-lg border font-mono transition-colors cursor-pointer ${
                isLiveActive
                  ? 'bg-[#089981]/15 border-[#089981]/50 text-[#089981]'
                  : 'bg-[#262a35] border-[#2a2e39] text-[#8d90a2]'
              }`}
              title="Toggle Live Price Tick Feed"
            >
              {isLiveActive ? <Play className="w-3 h-3 fill-current" /> : <Pause className="w-3 h-3" />}
              <span>{isLiveActive ? 'LIVE' : 'PAUSED'}</span>
            </button>

            {/* Close */}
            <button
              id="chart-modal-close-btn"
              onClick={onClose}
              className="p-1.5 text-[#8d90a2] hover:text-white hover:bg-[#262a35] rounded-lg transition-colors ml-2 cursor-pointer"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Technical Indicators & Tool Palette Ribbon */}
        <div className="flex items-center justify-between px-4 py-1.5 bg-[#171b26] border-b border-[#2a2e39] text-xs font-mono text-[#8d90a2] overflow-x-auto">
          {/* Left: Indicator Toggles */}
          <div className="flex items-center gap-3">
            <span className="text-[11px] uppercase tracking-wider text-[#dfe2f2] font-semibold">Overlays:</span>
            <label className="flex items-center gap-1 cursor-pointer hover:text-white">
              <input
                type="checkbox"
                checked={showEMA20}
                onChange={(e) => setShowEMA20(e.target.checked)}
                className="accent-[#2962ff]"
              />
              <span className="text-[#2962ff]">EMA 20</span>
            </label>
            <label className="flex items-center gap-1 cursor-pointer hover:text-white">
              <input
                type="checkbox"
                checked={showEMA50}
                onChange={(e) => setShowEMA50(e.target.checked)}
                className="accent-[#f59e0b]"
              />
              <span className="text-[#f59e0b]">EMA 50</span>
            </label>
            <label className="flex items-center gap-1 cursor-pointer hover:text-white">
              <input
                type="checkbox"
                checked={showEMA200}
                onChange={(e) => setShowEMA200(e.target.checked)}
                className="accent-[#a855f7]"
              />
              <span className="text-[#a855f7]">EMA 200</span>
            </label>
            <label className="flex items-center gap-1 cursor-pointer hover:text-white">
              <input
                type="checkbox"
                checked={showBollinger}
                onChange={(e) => setShowBollinger(e.target.checked)}
                className="accent-[#089981]"
              />
              <span className="text-[#089981]">Bollinger Bands</span>
            </label>
            <label className="flex items-center gap-1 cursor-pointer hover:text-white">
              <input
                type="checkbox"
                checked={showFibonacci}
                onChange={(e) => setShowFibonacci(e.target.checked)}
                className="accent-[#f59e0b]"
              />
              <span className="text-[#f59e0b]">Fibonacci</span>
            </label>
            <label className="flex items-center gap-1 cursor-pointer hover:text-white">
              <input
                type="checkbox"
                checked={showRSI}
                onChange={(e) => setShowRSI(e.target.checked)}
                className="accent-[#a855f7]"
              />
              <span className="text-[#a855f7]">RSI</span>
            </label>
          </div>

          {/* Right: Hovered Bar Metric HUD */}
          {hoveredCandle && (
            <div className="hidden xl:flex items-center gap-3 text-[11px] bg-[#131722] px-3 py-0.5 rounded border border-[#2a2e39]">
              <span>O: <b className="text-white">${hoveredCandle.open}</b></span>
              <span>H: <b className="text-[#089981]">${hoveredCandle.high}</b></span>
              <span>L: <b className="text-[#f23645]">${hoveredCandle.low}</b></span>
              <span>C: <b className="text-white">${hoveredCandle.close}</b></span>
              <span>V: <b className="text-[#dfe2f2]">{hoveredCandle.volume}</b></span>
            </div>
          )}
        </div>

        {/* Main Chart Body: Left Drawing Tools + Canvas + Right Pro Terminal */}
        <div className="flex-1 flex overflow-hidden relative">
          {/* Left Vertical Drawing Tool Strip */}
          <div className="w-12 bg-[#171b26] border-r border-[#2a2e39] flex flex-col items-center py-3 gap-2 shrink-0">
            <button
              onClick={() => setActiveTool('crosshair')}
              className={`p-2 rounded-lg transition-colors cursor-pointer ${
                activeTool === 'crosshair'
                  ? 'bg-[#2962ff] text-white shadow-md'
                  : 'text-[#8d90a2] hover:text-white hover:bg-[#262a35]'
              }`}
              title="Crosshair Inspect"
            >
              <Move className="w-4 h-4" />
            </button>
            <button
              onClick={() => setActiveTool('horizontal')}
              className={`p-2 rounded-lg transition-colors cursor-pointer ${
                activeTool === 'horizontal'
                  ? 'bg-[#2962ff] text-white shadow-md'
                  : 'text-[#8d90a2] hover:text-white hover:bg-[#262a35]'
              }`}
              title="Add Horizontal Support/Resistance Level"
            >
              <Minus className="w-4 h-4" />
            </button>
            <button
              onClick={() => setShowFibonacci(!showFibonacci)}
              className={`p-2 rounded-lg transition-colors cursor-pointer ${
                showFibonacci
                  ? 'bg-[#f59e0b] text-black font-bold shadow-md'
                  : 'text-[#8d90a2] hover:text-white hover:bg-[#262a35]'
              }`}
              title="Toggle Fibonacci Retracements"
            >
              <Hash className="w-4 h-4" />
            </button>
            <button
              onClick={() => {
                if (drawnLines.length > 0) setDrawnLines([]);
              }}
              className="p-2 text-[#8d90a2] hover:text-[#f23645] hover:bg-[#262a35] rounded-lg transition-colors cursor-pointer mt-auto"
              title="Clear Drawn Lines"
            >
              <Trash2 className="w-4 h-4" />
            </button>
          </div>

          {/* Chart Display Area */}
          <div className="flex-1 relative bg-[#131722] min-h-[300px]">
            <canvas
              ref={canvasRef}
              onClick={handleCanvasClick}
              onMouseMove={handleMouseMove}
              onMouseLeave={handleMouseLeave}
              className="w-full h-full cursor-crosshair block"
            />

            {/* Notification alert floating toasts */}
            {orderSuccessMsg && (
              <div className="absolute top-4 left-4 bg-[#089981] text-white px-3 py-2 rounded-xl text-xs font-mono flex items-center gap-2 shadow-2xl animate-fade-in z-30">
                <CheckCircle className="w-4 h-4" />
                {orderSuccessMsg}
              </div>
            )}
            {alertSuccess && (
              <div className="absolute top-14 left-4 bg-[#2962ff] text-white px-3 py-2 rounded-xl text-xs font-mono flex items-center gap-2 shadow-2xl animate-fade-in z-30">
                <Bell className="w-4 h-4" />
                {alertSuccess}
              </div>
            )}
          </div>

          {/* Right Professional Terminal */}
          <div className="w-80 lg:w-96 bg-[#171b26] border-l border-[#2a2e39] flex flex-col overflow-y-auto">
            {/* Terminal Sub-Tab Header */}
            <div className="grid grid-cols-3 bg-[#1e222d] border-b border-[#2a2e39] text-xs font-mono">
              <button
                onClick={() => setActiveSideTab('trade')}
                className={`py-2.5 font-bold transition-colors cursor-pointer ${
                  activeSideTab === 'trade'
                    ? 'text-white border-b-2 border-[#2962ff] bg-[#171b26]'
                    : 'text-[#8d90a2] hover:text-white'
                }`}
              >
                Order Entry
              </button>
              <button
                onClick={() => setActiveSideTab('alerts')}
                className={`py-2.5 font-bold transition-colors cursor-pointer ${
                  activeSideTab === 'alerts'
                    ? 'text-white border-b-2 border-[#2962ff] bg-[#171b26]'
                    : 'text-[#8d90a2] hover:text-white'
                }`}
              >
                Alerts ({alerts.filter((a) => !a.triggered).length})
              </button>
              <button
                onClick={() => setActiveSideTab('depth')}
                className={`py-2.5 font-bold transition-colors cursor-pointer ${
                  activeSideTab === 'depth'
                    ? 'text-white border-b-2 border-[#2962ff] bg-[#171b26]'
                    : 'text-[#8d90a2] hover:text-white'
                }`}
              >
                Order Book
              </button>
            </div>

            {/* TAB 1: ORDER ENTRY */}
            {activeSideTab === 'trade' && (
              <div className="p-4 space-y-4 flex-1 flex flex-col">
                <div className="flex items-center justify-between pb-2 border-b border-[#2a2e39]">
                  <span className="font-bold text-xs text-white uppercase font-mono">
                    Simulated DMA Execution
                  </span>
                  <span
                    className={`text-xs font-mono font-bold ${
                      activePnL >= 0 ? 'text-[#089981]' : 'text-[#f23645]'
                    }`}
                  >
                    PnL: {activePnL >= 0 ? `+$${activePnL.toFixed(2)}` : `-$${Math.abs(activePnL).toFixed(2)}`}
                  </span>
                </div>

                {/* Buy / Sell Buttons */}
                <div className="grid grid-cols-2 gap-2">
                  <button
                    onClick={() => setOrderType('BUY')}
                    className={`py-2.5 rounded-xl font-bold text-xs font-mono transition-all cursor-pointer ${
                      orderType === 'BUY'
                        ? 'bg-[#089981] text-white shadow-lg shadow-[#089981]/25 ring-2 ring-[#089981]'
                        : 'bg-[#1e222d] text-[#089981] border border-[#2a2e39]'
                    }`}
                  >
                    BUY / LONG
                  </button>
                  <button
                    onClick={() => setOrderType('SELL')}
                    className={`py-2.5 rounded-xl font-bold text-xs font-mono transition-all cursor-pointer ${
                      orderType === 'SELL'
                        ? 'bg-[#f23645] text-white shadow-lg shadow-[#f23645]/25 ring-2 ring-[#f23645]'
                        : 'bg-[#1e222d] text-[#f23645] border border-[#2a2e39]'
                    }`}
                  >
                    SELL / SHORT
                  </button>
                </div>

                {/* Order Controls */}
                <div className="space-y-3 text-xs">
                  <div>
                    <label className="text-[#8d90a2] block mb-1 font-mono">Quantity / Units</label>
                    <div className="flex items-center bg-[#1e222d] border border-[#2a2e39] rounded-xl">
                      <button
                        onClick={() => setOrderQuantity(Math.max(1, orderQuantity - 1))}
                        className="p-2 text-[#8d90a2] hover:text-white"
                      >
                        <Minus className="w-3.5 h-3.5" />
                      </button>
                      <input
                        type="number"
                        value={orderQuantity}
                        onChange={(e) => setOrderQuantity(Math.max(1, +e.target.value || 1))}
                        className="w-full bg-transparent text-center font-mono text-white outline-none"
                      />
                      <button
                        onClick={() => setOrderQuantity(orderQuantity + 1)}
                        className="p-2 text-[#8d90a2] hover:text-white"
                      >
                        <Plus className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  </div>

                  {/* Bracket Take Profit & Stop Loss */}
                  <div className="grid grid-cols-2 gap-2">
                    <div>
                      <label className="text-[#089981] block mb-1 font-mono text-[11px]">Take Profit ($)</label>
                      <input
                        type="text"
                        value={takeProfit}
                        onChange={(e) => setTakeProfit(e.target.value)}
                        className="w-full bg-[#1e222d] border border-[#2a2e39] rounded-xl p-2 font-mono text-white outline-none text-xs"
                      />
                    </div>
                    <div>
                      <label className="text-[#f23645] block mb-1 font-mono text-[11px]">Stop Loss ($)</label>
                      <input
                        type="text"
                        value={stopLoss}
                        onChange={(e) => setStopLoss(e.target.value)}
                        className="w-full bg-[#1e222d] border border-[#2a2e39] rounded-xl p-2 font-mono text-white outline-none text-xs"
                      />
                    </div>
                  </div>

                  {/* Order Summary Specs */}
                  <div className="p-3 rounded-xl bg-[#131722] border border-[#2a2e39] text-[11px] font-mono space-y-1">
                    <div className="flex justify-between text-[#8d90a2]">
                      <span>Market Price:</span>
                      <span className="text-white">${currentLivePrice.toFixed(2)}</span>
                    </div>
                    <div className="flex justify-between text-[#8d90a2]">
                      <span>Order Value:</span>
                      <span className="text-white">${(currentLivePrice * orderQuantity).toFixed(2)}</span>
                    </div>
                    <div className="flex justify-between text-[#8d90a2]">
                      <span>Est. Risk/Reward:</span>
                      <span className="text-[#089981] font-bold">1 : 2.4</span>
                    </div>
                  </div>

                  <button
                    onClick={handleExecuteTrade}
                    className={`w-full py-3 rounded-xl font-bold text-xs uppercase tracking-wider text-white transition-all shadow-lg cursor-pointer ${
                      orderType === 'BUY'
                        ? 'bg-[#089981] hover:brightness-110 shadow-[#089981]/25'
                        : 'bg-[#f23645] hover:brightness-110 shadow-[#f23645]/25'
                    }`}
                  >
                    Place {orderType} Market Order
                  </button>
                </div>

                {/* Active Positions List */}
                <div className="mt-auto pt-3 border-t border-[#2a2e39]">
                  <div className="text-[11px] uppercase font-bold text-[#8d90a2] mb-2 font-mono flex items-center justify-between">
                    <span>Active Positions ({positions.length})</span>
                    <span className="text-[#2962ff]">Real-Time Sync</span>
                  </div>
                  {positions.length === 0 ? (
                    <p className="text-[11px] text-[#8d90a2] italic">No active simulated trades.</p>
                  ) : (
                    <div className="space-y-2 max-h-36 overflow-y-auto">
                      {positions.map((pos) => {
                        const diff =
                          pos.type === 'BUY' ? currentLivePrice - pos.price : pos.price - currentLivePrice;
                        const posPnl = diff * pos.qty;
                        return (
                          <div
                            key={pos.id}
                            className="p-2 rounded-xl bg-[#131722] border border-[#2a2e39] text-[11px] font-mono flex items-center justify-between"
                          >
                            <div>
                              <span
                                className={`font-bold mr-1.5 ${
                                  pos.type === 'BUY' ? 'text-[#089981]' : 'text-[#f23645]'
                                }`}
                              >
                                {pos.type} {pos.qty}x
                              </span>
                              <span className="text-[#8d90a2]">@ ${pos.price.toFixed(2)}</span>
                            </div>
                            <div className="flex items-center gap-2">
                              <span
                                className={`font-bold ${
                                  posPnl >= 0 ? 'text-[#089981]' : 'text-[#f23645]'
                                }`}
                              >
                                {posPnl >= 0 ? `+$${posPnl.toFixed(2)}` : `-$${Math.abs(posPnl).toFixed(2)}`}
                              </span>
                              <button
                                onClick={() => handleClosePosition(pos.id)}
                                className="text-[10px] text-[#f23645] hover:underline"
                              >
                                Close
                              </button>
                            </div>
                          </div>
                        );
                      })}
                    </div>
                  )}
                </div>
              </div>
            )}

            {/* TAB 2: ALERTS MANAGER */}
            {activeSideTab === 'alerts' && (
              <div className="p-4 space-y-4">
                <form onSubmit={handleCreateAlert} className="space-y-3">
                  <div className="font-bold text-xs text-white uppercase font-mono">
                    Create Instant Price Alert
                  </div>
                  <div>
                    <label className="text-[11px] text-[#8d90a2] block mb-1 font-mono">
                      Target Price ($)
                    </label>
                    <input
                      type="number"
                      step="0.01"
                      value={newAlertPrice}
                      onChange={(e) => setNewAlertPrice(e.target.value)}
                      className="w-full bg-[#1e222d] border border-[#2a2e39] rounded-xl p-2 text-white font-mono text-xs outline-none"
                    />
                  </div>
                  <button
                    type="submit"
                    className="w-full py-2.5 bg-[#2962ff] hover:brightness-110 text-white font-bold text-xs rounded-xl font-mono transition-all cursor-pointer shadow-lg shadow-[#2962ff]/25 flex items-center justify-center gap-1.5"
                  >
                    <Bell className="w-3.5 h-3.5" /> Arm Price Alert
                  </button>
                </form>

                <div className="pt-3 border-t border-[#2a2e39]">
                  <div className="text-[11px] uppercase font-bold text-[#8d90a2] mb-2 font-mono">
                    Active Watchers ({alerts.length})
                  </div>
                  <div className="space-y-2 max-h-56 overflow-y-auto">
                    {alerts.map((al) => (
                      <div
                        key={al.id}
                        className={`p-2.5 rounded-xl border text-xs font-mono flex items-center justify-between ${
                          al.triggered
                            ? 'bg-[#262a35]/40 border-[#2a2e39] text-[#8d90a2]'
                            : 'bg-[#131722] border-[#2962ff]/30 text-white'
                        }`}
                      >
                        <div>
                          <div className="font-bold">
                            {al.condition} ${al.price.toFixed(2)}
                          </div>
                          <div className="text-[10px] text-[#8d90a2]">
                            {al.triggered ? 'Status: Fired' : 'Status: Arm / Listening'}
                          </div>
                        </div>
                        <button
                          onClick={() => setAlerts(alerts.filter((a) => a.id !== al.id))}
                          className="text-[#8d90a2] hover:text-[#f23645]"
                        >
                          <Trash2 className="w-3.5 h-3.5" />
                        </button>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            )}

            {/* TAB 3: ORDER BOOK LEVEL 2 */}
            {activeSideTab === 'depth' && (
              <div className="p-4 space-y-3 font-mono text-xs">
                <div className="flex items-center justify-between pb-2 border-b border-[#2a2e39]">
                  <span className="font-bold text-white uppercase text-[11px]">Level 2 Depth</span>
                  <span className="text-[10px] text-[#089981]">DMA Direct Feed</span>
                </div>

                <div className="space-y-1">
                  <div className="text-[10px] text-[#8d90a2] uppercase flex justify-between px-1">
                    <span>Ask Price</span>
                    <span>Size</span>
                    <span>Total</span>
                  </div>
                  {[
                    { price: (currentLivePrice * 1.003).toFixed(2), size: '4,280', total: '14.2k' },
                    { price: (currentLivePrice * 1.002).toFixed(2), size: '2,150', total: '9.9k' },
                    { price: (currentLivePrice * 1.001).toFixed(2), size: '1,890', total: '7.7k' },
                  ].map((ask, i) => (
                    <div
                      key={i}
                      className="flex justify-between px-2 py-1 rounded bg-[#f23645]/10 text-[#f23645] text-[11px]"
                    >
                      <span className="font-bold">${ask.price}</span>
                      <span>{ask.size}</span>
                      <span className="text-[#8d90a2]">{ask.total}</span>
                    </div>
                  ))}
                </div>

                {/* Spread Display */}
                <div className="py-1.5 px-3 bg-[#131722] rounded-lg border border-[#2a2e39] text-center text-xs font-bold text-white">
                  Spread: $0.02 (0.015%)
                </div>

                <div className="space-y-1">
                  <div className="text-[10px] text-[#8d90a2] uppercase flex justify-between px-1">
                    <span>Bid Price</span>
                    <span>Size</span>
                    <span>Total</span>
                  </div>
                  {[
                    { price: (currentLivePrice * 0.999).toFixed(2), size: '3,450', total: '3.4k' },
                    { price: (currentLivePrice * 0.998).toFixed(2), size: '5,120', total: '8.5k' },
                    { price: (currentLivePrice * 0.997).toFixed(2), size: '6,800', total: '15.3k' },
                  ].map((bid, i) => (
                    <div
                      key={i}
                      className="flex justify-between px-2 py-1 rounded bg-[#089981]/10 text-[#089981] text-[11px]"
                    >
                      <span className="font-bold">${bid.price}</span>
                      <span>{bid.size}</span>
                      <span className="text-[#8d90a2]">{bid.total}</span>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

