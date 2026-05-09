import React from 'react';

const SLTIWhoWeServe: React.FC = () => {
  return (
    <section className="bg-white py-24 px-6 md:px-12 lg:px-20">
      <div className="max-w-7xl mx-auto flex flex-col lg:flex-row gap-16 items-start">
        
        {/* Left Column: Your Exact Copy */}
        <div className="w-full lg:w-1/2 space-y-10">
          <h2 className="text-4xl md:text-5xl font-black text-[#1A2238] uppercase tracking-tighter">
            WHO WE SERVE
          </h2>
          
          <div className="space-y-8 text-gray-600 text-lg md:text-xl leading-relaxed font-light">
            <p>
              SLTI serves a deliberately broad but specifically defined audience — every individual 
              who carries leadership potential and operates, or aspires to operate, in any sector 
              of society. SLTI recognizes that leadership is not confined to a title; it is a posture, 
              a calling, and a craft.
            </p>

            <div className="space-y-8 pt-4">
              {/* Group 1 */}
              <div className="space-y-1">
                <p className="text-[#1A2238] font-semibold">
                  Youth and young adults (16-30) with leadership potential.
                </p>
                <p className="text-gray-500">
                  Students, campus leaders, young ministers, and community changemakers.
                </p>
              </div>

              {/* Group 2 */}
              <div className="space-y-1">
                <p className="text-[#1A2238] font-semibold">
                  Mid-career professionals, ministry leaders, business owners, and public servants 
                </p>
                <p className="text-gray-500">
                  seeking to lead at greater capacity and with greater impact.
                </p>
              </div>

              {/* Group 3 */}
              <div className="space-y-1">
                <p className="text-[#1A2238] font-semibold">
                  Organizational executives, government officials, pastors, and senior leaders 
                </p>
                <p className="text-gray-500">
                  who require systems-level thinking, governance tools, and peer development.
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Right Column: Rounded Image Anchor */}
        <div className="w-full lg:w-1/2">
          <div className="relative overflow-hidden rounded-[3rem] shadow-2xl">
            <img 
              src="/assets/slti/audience-wide.jpg" 
              alt="SLTI Leadership Audience" 
              className="w-full h-auto object-cover"
            />
          </div>
        </div>

      </div>
    </section>
  );
};

export default SLTIWhoWeServe;