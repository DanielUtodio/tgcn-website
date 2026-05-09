import React from 'react';

const SLTIHero: React.FC = () => {
  return (
    <section className="bg-black text-white min-h-[95vh] flex items-center py-20 px-6 md:px-12 lg:px-20">
      <div className="max-w-7xl mx-auto flex flex-col lg:flex-row items-center gap-12 lg:gap-24 w-full">
        
        {/* Branding Block */}
        <div className="w-full lg:w-1/3 flex flex-col items-center lg:items-start text-center lg:text-left">
          <span className="text-[10px] tracking-[0.5em] uppercase opacity-50 mb-6">THE GOD CHASERS NATIONS</span>
          <h1 className="text-7xl md:text-9xl font-serif italic leading-[0.85] mb-6">
            Servant <br /> Leaders
          </h1>
          <p className="text-xs tracking-[0.4em] uppercase opacity-80 text-[#E11D48] font-bold">Team Leads Group</p>
        </div>

        {/* Massive Intro Description */}
        <div className="w-full lg:w-2/3">
          <p className="text-2xl md:text-4xl font-bold leading-[1.1] uppercase tracking-tight border-l-0 lg:border-l-[10px] border-white lg:pl-16">
            SERVANT LEADERSHIP TRAINING INSTITUTE (SLTI) IS THE LEADERSHIP DEVELOPMENT ENGINE OF 
            THE GOD CHASERS NATION (TGCN). OPERATES AS THE MOST STRATEGICALLY SIGNIFICANT OF 
            TGCN'S SEVEN EXPRESSIONS — FUNCTIONING SIMULTANEOUSLY AS THE MOVEMENT'S ADMINISTRATIVE APEX.
          </p>
        </div>

      </div>
    </section>
  );
};

export default SLTIHero;