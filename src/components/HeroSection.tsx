import React from 'react';
import { motion } from 'motion/react';
import { Sparkles, ArrowRight, ShieldCheck, Zap, BarChart2 } from 'lucide-react';

interface HeroSectionProps {
  onGetStarted: () => void;
  onExploreIdeas: () => void;
}

export const HeroSection: React.FC<HeroSectionProps> = ({ onGetStarted, onExploreIdeas }) => {
  return (
    <section
      id="hero-section"
      className="relative w-full min-h-[580px] lg:min-h-[640px] flex items-center justify-center overflow-hidden pt-20 pb-16 bg-black"
    >
      {/* Background Image with Earth/Space Orbit Atmosphere */}
      <div
        className="absolute inset-0 bg-cover bg-center bg-no-repeat opacity-85 scale-105 transform transition-transform duration-1000"
        style={{
          backgroundImage: `url('https://lh3.googleusercontent.com/aida/AEtjO1UokoklnIwiW_JZoqopsG5FfjQwzKOJcQwMGYTiS_YdOgQYGjdgvzeORSZq73yDMKupxCj1i-nmlAeV3S_3cUL6gjngub6EvHXXC9fmEtp7-Cyu7lImkLnb_yIZJLKcMfoZWKWc6oxZ4EHVKrSKdFRof_qK6mHodDUlKNzQiobiYEH9Bs_tt9-hyGpPDktjWCBTd7OM4cElpw44669YDDMSv5M3ZhMKLaQHwjTUmlRa2BzjM0LBWd1Tsm8')`,
        }}
      />

      {/* Atmospheric Gradients overlay */}
      <div className="absolute inset-0 bg-gradient-to-b from-black/80 via-black/35 to-black pointer-events-none" />
      <div className="absolute inset-0 bg-radial-at-c from-transparent via-black/40 to-black pointer-events-none" />

      {/* Hero Content Box */}
      <div className="relative z-10 flex flex-col items-center text-center px-4 sm:px-6 max-w-4xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, ease: 'easeOut' }}
          className="flex flex-col items-center"
        >
          {/* Main Headline */}
          <h1 className="font-['Hanken_Grotesk'] text-5xl sm:text-7xl lg:text-8xl tracking-tight text-[#dfe2f2] mb-6 drop-shadow-2xl font-bold leading-[1.05]">
            Look first /<br />
            <span className="text-[#8d90a2] hover:text-[#b2b5be] transition-colors">Then leap.</span>
          </h1>

          {/* Subtitle */}
          <p className="font-['Inter'] text-base sm:text-xl lg:text-2xl text-[#c3c5d8] mb-8 sm:mb-10 max-w-2xl font-normal leading-relaxed">
            The best trades require research, then commitment. Join 60 million traders and investors making better, brighter decisions in the world&apos;s markets.
          </p>

          {/* CTA Action */}
          <div className="flex flex-col sm:flex-row items-center gap-4">
            <button
              id="hero-get-started-cta"
              onClick={onGetStarted}
              className="w-full sm:w-auto bg-[#dfe2f2] text-black font-['Inter'] font-semibold py-3.5 px-8 sm:py-4 sm:px-10 rounded-full hover:bg-white hover:scale-105 active:scale-95 transition-all duration-300 shadow-2xl shadow-white/10 cursor-pointer text-base"
            >
              Get started for free
            </button>
            <button
              id="hero-explore-ideas-cta"
              onClick={onExploreIdeas}
              className="w-full sm:w-auto text-[#dfe2f2] hover:text-white bg-[#1e222d]/70 hover:bg-[#1e222d] border border-[#2a2e39] font-medium py-3.5 px-6 rounded-full transition-all duration-200 text-sm flex items-center justify-center gap-2 cursor-pointer backdrop-blur-sm"
            >
              Explore community ideas
              <ArrowRight className="w-4 h-4 text-[#2962ff]" />
            </button>
          </div>

          {/* Proof points / Live stats */}
          <div className="mt-12 flex flex-wrap items-center justify-center gap-6 sm:gap-10 text-xs sm:text-sm text-[#8d90a2] font-mono">
            <div className="flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-[#089981] animate-ping" />
              <span className="text-[#dfe2f2] font-semibold">60M+</span> Active Traders
            </div>
            <div className="hidden sm:block text-[#2a2e39]">•</div>
            <div className="flex items-center gap-2">
              <BarChart2 className="w-4 h-4 text-[#2962ff]" />
              <span className="text-[#dfe2f2] font-semibold">1.2M+</span> Published Ideas
            </div>
            <div className="hidden sm:block text-[#2a2e39]">•</div>
            <div className="flex items-center gap-2">
              <Zap className="w-4 h-4 text-[#ffb3b0]" />
              <span className="text-[#dfe2f2] font-semibold">Real-time</span> Global Feeds
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};
