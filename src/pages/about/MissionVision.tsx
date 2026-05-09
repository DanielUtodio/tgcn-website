import React from 'react';

const SLTIMissionVision: React.FC = () => {
  return (
    <section className="bg-white py-24 space-y-24 px-6 md:px-12 lg:px-20">
      <div className="max-w-7xl mx-auto space-y-32">
        
        {/* 1. VISION: Image Left, Text Right */}
        <div className="flex flex-col lg:flex-row items-center gap-12 lg:gap-20">
          <div className="w-full lg:w-1/2">
            <img 
              src="/assets/slti/vision-jigsaw.png" 
              alt="Vision jigsaw" 
              className="w-full h-auto rounded-3xl"
            />
          </div>
          <div className="w-full lg:w-1/2 space-y-6">
            <span className="text-[#E11D48] font-bold tracking-widest uppercase text-sm">FOUNDATION</span>
            <h2 className="text-5xl font-black text-[#1A2238] uppercase">Vision</h2>
            <p className="text-2xl text-gray-600 leading-relaxed font-light">
              Raising Godly oriented youths that Fears God!. Building a strong network of Influence.
            </p>
          </div>
        </div>

        {/* 2. MISSION: Text Left, Image Right */}
        <div className="flex flex-col-reverse lg:flex-row items-center gap-12 lg:gap-20">
          <div className="w-full lg:w-1/2 space-y-6">
            <span className="text-[#E11D48] font-bold tracking-widest uppercase text-sm">MANDATE</span>
            <h2 className="text-5xl font-black text-[#1A2238] uppercase">Mission</h2>
            <p className="text-2xl text-gray-600 leading-relaxed font-light">
              Restoring the Wealth of the Nations to God's People.
            </p>
          </div>
          <div className="w-full lg:w-1/2">
            <img 
              src="/assets/slti/mission-jigsaw.png" 
              alt="Mission jigsaw" 
              className="w-full h-auto rounded-3xl"
            />
          </div>
        </div>

      </div>
    </section>
  );
};

export default SLTIMissionVision;