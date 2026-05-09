import React from 'react';

const KBHHero: React.FC = () => {
  return (
    <section className="relative w-full h-[75vh] min-h-[550px] flex items-center justify-center overflow-hidden">
      {/* 1. Background Image Layer */}
      <div className="absolute inset-0 z-0">
        <img 
          src="/assets/expressions/hero-bg.jpg" 
          alt="Kingdom Business Hub Background" 
          className="w-full h-full object-cover"
        />
        {/* Dark overlay matching the depth of your image */}
        <div className="absolute inset-0 bg-black/60 z-10" />
      </div>

      {/* 2. Centered Content Stack */}
      <div className="relative z-20 text-center text-white px-6 md:px-12 max-w-5xl flex flex-col items-center">
        
        {/* Top Tagline */}
        <span className="text-[10px] md:text-xs font-black tracking-[0.25em] text-white/90 uppercase mb-4">
          WELCOME TO KINGDOM BUSINESS HUB
        </span>

        {/* Big Bold Header */}
        <h3 className="text-2xl md:text-4xl lg:text-4xl font-medium tracking-tight leading-tight mb-6 max-w-4xl">
          Central Hub for all Kingdom Entrepreneurs who desire to control the Economy of Nations.
        </h3>

        {/* Exact Subtext Copy */}
        <p className="text-gray-200 text-base md:text-xl leading-relaxed max-w-2xl mb-8 font-medium">
          Promoting Business Excellence and Growth
        </p>

        {/* Action Button */}
        <div>
          <button className="bg-[#722F37] hover:bg-white hover:text-[#1A2238] text-white transition-all duration-300 px-8 py-3.5 text-xs font-bold uppercase tracking-widest rounded-lg shadow-lg">
            Join the Hub
          </button>
        </div>

      </div>
    </section>
  );
};

export default KBHHero;