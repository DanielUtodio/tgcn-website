import React from 'react';

const KBHAbout: React.FC = () => {
  return (
    <section className="py-20 md:py-28 px-6 md:px-12 lg:px-20 bg-[#FAFBFD]">
      <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-center">
        
        {/* Left Column: Clean Text Content Block */}
        <div className="space-y-6">
          {/* Section Header Tag */}
          
          {/* Main Title */}
          
          {/* Right Column: Landscape Visual Block */}
        <div className="w-full aspect-[4/3] md:aspect-[16/10] rounded-[32px] overflow-hidden shadow-sm border border-gray-100">
          <img 
            src="/assets/kbh/kbh-about.jpg" 
            alt="Kingdom Business Hub Group" 
            className="w-full h-full object-cover"
          />
        </div>
          {/* Exact Revamped Body Copy */}
        </div>
            <aside className='w-full flex flex-col items-start gap-4'>
                <span className="text-[#722F37] text-xs font-black tracking-[0.25em] uppercase block">
                    OVERVIEW
                </span>
                <p className="text-gray-600 text-base md:text-lg leading-relaxed max-w-2xl font-normal">
                    The Kingdom Business Hub is established to empower both youths and business owners by providing skill development through training in skill acquisition and business management. Additionally, the hub serves as a platform facilitating connections with potential investors and buyers. It aims to cultivate a network of Kingdom entrepreneurs, fostering relationships and partnerships to promote business excellence and growth.
                </p>
            </aside>
      </div>
    </section>
  );
};

export default KBHAbout;