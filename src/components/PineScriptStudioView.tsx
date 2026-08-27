import React, { useState } from 'react';
import {
  Code,
  Play,
  Copy,
  Check,
  Sparkles,
  BookOpen,
  Terminal,
  Zap,
  ChevronRight,
  Shield,
  Layers,
} from 'lucide-react';

interface PineScriptStudioViewProps {
  onApplyToChart: (scriptName: string) => void;
}

export const PineScriptStudioView: React.FC<PineScriptStudioViewProps> = ({ onApplyToChart }) => {
  const [selectedPreset, setSelectedPreset] = useState<number>(0);
  const [copied, setCopied] = useState(false);
  const [isCompiled, setIsCompiled] = useState(false);
  const [compilerLogs, setCompilerLogs] = useState<string[]>([
    'Pine Script™ Compiler v6.2.0 initialized.',
    'Checking syntax and series bindings...',
    'Ready for runtime execution.',
  ]);

  const scriptPresets = [
    {
      name: 'Dynamic Bollinger Momentum Squeeze',
      author: 'PineMaster_Official',
      likes: '4,820',
      description:
        'Detects market volatility contractions using 20-period Bollinger Bands sitting inside Keltner Channels, signaling impending aggressive expansion breakouts.',
      code: `//@version=6
indicator("Dynamic Bollinger Momentum Squeeze [PRO]", overlay=true)

// Inputs
length = input.int(20, title="BB Length", minval=1)
mult = input.float(2.0, title="BB StdDev", minval=0.1)
keltnerMult = input.float(1.5, title="Keltner Multiplier")

// Bollinger Bands Calculation
basis = ta.sma(close, length)
dev = mult * ta.stdev(close, length)
upperBB = basis + dev
lowerBB = basis - dev

// Keltner Channels Calculation
trVal = ta.tr(true)
rangema = ta.ema(trVal, length)
upperKC = basis + rangema * keltnerMult
lowerKC = basis - rangema * keltnerMult

// Squeeze Condition: BB inside KC
squeezeOn = (lowerBB > lowerKC) and (upperBB < upperKC)

// Plot Visual Overlays
plot(basis, color=color.blue, title="Basis")
p1 = plot(upperBB, color=color.teal, title="Upper BB")
p2 = plot(lowerBB, color=color.teal, title="Lower BB")
fill(p1, p2, color=squeezeOn ? color.new(color.red, 80) : color.new(color.teal, 90))

// Alerts
alertcondition(ta.crossunder(lowerBB, lowerKC), title="Squeeze Fired", message="Bollinger squeeze fired into trend!")`,
    },
    {
      name: 'Smart Money Concepts & Order Block Finder',
      author: 'InstitutionalFlow',
      likes: '9,340',
      description:
        'Automated algorithmic detection of Fair Value Gaps (FVG), Market Structure Breaks (BOS/CHoCH), and bullish/bearish institutional Order Blocks.',
      code: `//@version=6
indicator("Smart Money Order Blocks & FVG [PRO]", overlay=true)

lookback = input.int(10, title="Swing High/Low Lookback")
fvgThreshold = input.float(0.0015, title="Minimum FVG Gap Ratio")

// Swing Identification
swingHigh = ta.highest(high, lookback)
swingLow = ta.lowest(low, lookback)

// Fair Value Gap Detection
bullishFVG = (low > high[2]) and ((low - high[2]) / close > fvgThreshold)
bearishFVG = (high < low[2]) and ((high[2] - high) / close > fvgThreshold)

bgcolor(bullishFVG ? color.new(color.green, 85) : na, title="Bullish FVG")
bgcolor(bearishFVG ? color.new(color.red, 85) : na, title="Bearish FVG")

plotshape(ta.crossover(close, swingHigh[1]), title="BOS Bull", location=location.abovebar, color=color.green, style=shape.labelup, text="BOS")`,
    },
    {
      name: 'Multi-Timeframe Trend Ribbons (EMA 20/50/200)',
      author: 'TrendAlgos',
      likes: '3,190',
      description:
        'Smooth gradient cloud visualizing macro trend alignment across short, medium, and multi-day exponential moving averages.',
      code: `//@version=6
indicator("MTF Trend Ribbon Pro", overlay=true)

ema20 = ta.ema(close, 20)
ema50 = ta.ema(close, 50)
ema200 = ta.ema(close, 200)

p20 = plot(ema20, color=color.blue, linewidth=2, title="Fast EMA")
p50 = plot(ema50, color=color.orange, linewidth=2, title="Medium EMA")
p200 = plot(ema200, color=color.purple, linewidth=3, title="Macro Baseline")

fill(p20, p50, color=ema20 > ema50 ? color.new(color.green, 80) : color.new(color.red, 80))`,
    },
  ];

  const currentScript = scriptPresets[selectedPreset];

  const handleCopy = () => {
    navigator.clipboard.writeText(currentScript.code);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const handleCompile = () => {
    setIsCompiled(false);
    setCompilerLogs([
      `Compiling '${currentScript.name}'...`,
      'Parsing AST expressions and series arrays...',
      'Memory buffers allocated: 0.84MB',
      'SUCCESS: 0 errors, 0 warnings. Indicator ready for deployment.',
    ]);
    setTimeout(() => {
      setIsCompiled(true);
    }, 600);
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      {/* Top Banner */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-6 pb-6 border-b border-[#2a2e39]">
        <div>
          <div className="flex items-center gap-2 mb-1">
            <span className="px-2 py-0.5 text-[10px] font-bold uppercase tracking-wider bg-[#a855f7]/15 text-[#a855f7] rounded border border-[#a855f7]/30 font-mono">
              Pine Script™ v6 IDE
            </span>
            <span className="text-xs text-[#089981] font-mono flex items-center gap-1">
              <Sparkles className="w-3.5 h-3.5" /> High-Performance Engine
            </span>
          </div>
          <h1 className="font-['Hanken_Grotesk'] text-2xl sm:text-3xl font-bold text-white tracking-tight">
            Pine Script™ Editor & Community Library
          </h1>
          <p className="text-xs sm:text-sm text-[#8d90a2] mt-1">
            Build custom trading algorithms, backtest statistical edge, and deploy indicators to live candlestick charts.
          </p>
        </div>

        <div className="flex items-center gap-3">
          <button
            onClick={handleCopy}
            className="flex items-center gap-1.5 px-3.5 py-2 bg-[#1e222d] hover:bg-[#262a35] border border-[#2a2e39] text-[#dfe2f2] rounded-xl text-xs font-mono transition-colors cursor-pointer"
          >
            {copied ? <Check className="w-4 h-4 text-[#089981]" /> : <Copy className="w-4 h-4" />}
            <span>{copied ? 'Copied' : 'Copy Script'}</span>
          </button>
          <button
            onClick={handleCompile}
            className="flex items-center gap-1.5 px-4 py-2 bg-[#2962ff] hover:brightness-110 text-white rounded-xl text-xs font-mono font-bold transition-all shadow-lg shadow-[#2962ff]/25 cursor-pointer"
          >
            <Play className="w-3.5 h-3.5 fill-current" />
            Compile & Execute
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Left: Script Presets & Strategy Library */}
        <div className="space-y-4">
          <div className="bg-[#171b26] border border-[#2a2e39] rounded-2xl p-4">
            <h3 className="font-bold text-sm text-white font-['Hanken_Grotesk'] mb-3 flex items-center gap-2">
              <BookOpen className="w-4 h-4 text-[#2962ff]" /> Featured Pine Indicators
            </h3>
            <div className="space-y-2">
              {scriptPresets.map((preset, idx) => (
                <div
                  key={preset.name}
                  onClick={() => {
                    setSelectedPreset(idx);
                    setIsCompiled(false);
                  }}
                  className={`p-3 rounded-xl border transition-all cursor-pointer ${
                    selectedPreset === idx
                      ? 'bg-[#2962ff]/10 border-[#2962ff] ring-1 ring-[#2962ff]'
                      : 'bg-[#1e222d] border-[#2a2e39] hover:border-[#3a3e4d]'
                  }`}
                >
                  <div className="font-bold text-xs text-white mb-1">{preset.name}</div>
                  <p className="text-[11px] text-[#8d90a2] line-clamp-2 mb-2 leading-relaxed">
                    {preset.description}
                  </p>
                  <div className="flex items-center justify-between text-[10px] font-mono text-[#8d90a2]">
                    <span>by {preset.author}</span>
                    <span className="text-[#089981]">★ {preset.likes}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Quick Pine Quick Reference */}
          <div className="bg-[#171b26] border border-[#2a2e39] rounded-2xl p-4 text-xs font-mono space-y-2">
            <div className="text-white font-bold font-['Hanken_Grotesk'] text-xs">
              Pine Script Core Capabilities
            </div>
            <div className="text-[#8d90a2] text-[11px] space-y-1">
              <div>• <b>ta.sma / ta.ema</b>: Fast series smoothers</div>
              <div>• <b>ta.rsi / ta.macd</b>: Momentum oscillators</div>
              <div>• <b>strategy.entry / exit</b>: Backtest execution</div>
              <div>• <b>alertcondition()</b>: Push notifications & webhooks</div>
            </div>
          </div>
        </div>

        {/* Center & Right: Code Editor & Compiler Output */}
        <div className="lg:col-span-2 flex flex-col space-y-4">
          {/* Editor Window */}
          <div className="bg-[#131722] border border-[#2a2e39] rounded-2xl overflow-hidden shadow-2xl flex flex-col">
            <div className="bg-[#1e222d] px-4 py-2.5 border-b border-[#2a2e39] flex items-center justify-between">
              <div className="flex items-center gap-2">
                <Terminal className="w-4 h-4 text-[#2962ff]" />
                <span className="font-mono text-xs text-white font-semibold">
                  {currentScript.name}.pine
                </span>
              </div>
              <span className="text-[11px] font-mono text-[#8d90a2]">Language: Pine Script™ v6</span>
            </div>

            {/* Code Body */}
            <div className="p-4 overflow-x-auto bg-[#0a0e19] font-mono text-xs leading-relaxed text-[#dfe2f2]">
              <pre className="text-[11px]">
                <code>{currentScript.code}</code>
              </pre>
            </div>
          </div>

          {/* Compiler Output Console */}
          <div className="bg-[#171b26] border border-[#2a2e39] rounded-2xl p-4 font-mono text-xs">
            <div className="flex items-center justify-between pb-2 border-b border-[#2a2e39] mb-2">
              <div className="flex items-center gap-2 text-white font-bold text-xs">
                <Terminal className="w-3.5 h-3.5 text-[#089981]" /> Compiler Output & Runtime Console
              </div>
              {isCompiled && (
                <span className="text-[10px] text-[#089981] font-bold bg-[#089981]/15 px-2 py-0.5 rounded border border-[#089981]/30">
                  Ready to Plot
                </span>
              )}
            </div>

            <div className="space-y-1 text-[11px]">
              {compilerLogs.map((log, i) => (
                <div
                  key={i}
                  className={
                    log.includes('SUCCESS')
                      ? 'text-[#089981] font-bold'
                      : log.includes('Checking')
                      ? 'text-[#f59e0b]'
                      : 'text-[#8d90a2]'
                  }
                >
                  &gt; {log}
                </div>
              ))}
            </div>

            {isCompiled && (
              <div className="mt-4 pt-3 border-t border-[#2a2e39] flex justify-end">
                <button
                  onClick={() => onApplyToChart(currentScript.name)}
                  className="px-4 py-2 bg-[#089981] hover:brightness-110 text-white rounded-xl font-bold text-xs font-mono transition-all shadow-lg shadow-[#089981]/25 cursor-pointer"
                >
                  Apply Script to Chart Modal ↗
                </button>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};
