import React from 'react';

const SLTIMissionVision: React.FC = () => {
  return (
    <section className="bg-white py-32 px-6 md:px-12 lg:px-20 overflow-hidden">
      <div className="max-w-7xl mx-auto space-y-40">
        
        {/* 1. VISION: Image Left, Text Right */}
        <div className="flex flex-col lg:flex-row items-center gap-16 lg:gap-24">
          <div className="w-full lg:w-1/2 group">
            <img 
              src="/assets/slti/vision-piece.png" 
              alt="Vision jigsaw piece" 
              className="w-full h-auto drop-shadow-2xl transform group-hover:scale-105 transition-transform duration-700"
            />
          </div>
          <div className="w-full lg:w-1/2 space-y-8">
            <div className="space-y-4">
              <span className="text-[#E11D48] font-black tracking-[0.3em] uppercase text-xs">FOUNDATION</span>
              <h2 className="text-6xl font-black text-[#1A2238] uppercase tracking-tighter">Vision</h2>
            </div>
            <p className="text-2xl md:text-3xl text-gray-600 leading-tight font-light max-w-xl">
              Raising Godly oriented youths that <span className="text-[#1A2238] font-medium italic">Fears God!</span> Building a strong network of Influence.
            </p>
          </div>
        </div>

        {/* 2. MISSION: Text Left, Image Right */}
        <div className="flex flex-col-reverse lg:flex-row items-center gap-16 lg:gap-24">
          <div className="w-full lg:w-1/2 space-y-8">
            <div className="space-y-4">
              <span className="text-[#E11D48] font-black tracking-[0.3em] uppercase text-xs">THE MANDATE</span>
              <h2 className="text-6xl font-black text-[#1A2238] uppercase tracking-tighter">Mission</h2>
            </div>
            <p className="text-2xl md:text-3xl text-gray-600 leading-tight font-light max-w-xl">
              Restoring the <span className="text-[#1A2238] font-medium">Wealth of the Nations</span> to God's People.
            </p>
          </div>
          <div className="w-full lg:w-1/2 group">
            <img 
              src="/assets/slti/mission-piece.png" 
              alt="Mission jigsaw piece" 
              className="w-full h-auto drop-shadow-2xl transform group-hover:scale-105 transition-transform duration-700"
            />
          </div>
        </div>

      </div>
    </section>
  );
};

export default SLTIMissionVision;