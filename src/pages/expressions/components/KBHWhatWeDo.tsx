import React from 'react';

interface ActivityItem {
  imageSrc: string;
  imageAlt: string;
  title: string;
  description: string;
}

const activities: ActivityItem[] = [
  {
    imageSrc: "/assets/kbh/flyer-masterclass.jpg",
    imageAlt: "Masterclass Business Summit Flyer",
    title: "Global Masterclasses Business Summit",
    description: "An elite business training initiative designed to empower entrepreneurs, founders, and business leaders with cutting-edge knowledge and actionable insights."
  },
  {
    imageSrc: "/assets/kbh/flyer-ebs.jpg",
    imageAlt: "The Entrepreneurial Business Summit Flyer",
    title: "The Entrepreneurial Business Summit (EBS)",
    description: "A dynamic training and empowerment platform designed to provide deep financial insight, smart business strategies, and faith-driven perspectives"
  },
  {
    imageSrc: "/assets/kbh/flyer-wealth.jpg",
    imageAlt: "Kingdom Wealth Series Flyer",
    title: "Kingdom Wealth Series",
    description: "The Kingdom Wealth Conference Series is a strategic platform committed to empowering believers and marketplace apostles with the wisdom, capacity, and grace need."
  }
];

const KBHWhatWeDo: React.FC = () => {
  return (
    <section className="w-full bg-white">
      
      {/* 1. Header Area (Light Background) */}
      <div className="py-16 px-6 md:px-12 text-center max-w-4xl mx-auto space-y-4">
        <h2 className="text-4xl md:text-5xl font-bold tracking-tight text-[#1A2238] uppercase">
          WHAT WE DO
        </h2>
        <p className="text-gray-700 text-lg md:text-xl font-medium">
          We promote business excellence and growth through:
        </p>
      </div>

      {/* 2. Content Block (Deep Slate Background) */}
      <div className="bg-[#111827] py-20 px-6 md:px-12 lg:px-20 text-white">
        <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-12 lg:gap-16">
          {activities.map((item, index) => (
            <div key={index} className="flex flex-col items-center text-center space-y-6">
              
              {/* Flyer Card Frame */}
              <div className="w-full aspect-square rounded-2xl overflow-hidden shadow-2xl border border-white/5 bg-gray-900">
                <img 
                  src={item.imageSrc} 
                  alt={item.imageAlt} 
                  className="w-full h-full object-cover hover:scale-105 transition-transform duration-500"
                />
              </div>

              {/* Gold Graduation Cap Icon Badge */}
              <div className="w-12 h-12 rounded-full bg-[#D4AF37] flex items-center justify-center shadow-lg shadow-black/30">
                <svg 
                  className="w-6 h-6 text-white" 
                  fill="none" 
                  stroke="currentColor" 
                  strokeWidth="2" 
                  viewBox="0 0 24 24"
                >
                  <path d="M12 14l9-5-9-5-9 5 9 5z" />
                  <path d="M12 14l6.16-3.422a12.083 12.083 0 01.665 6.479A11.952 11.952 0 0012 20.055a11.952 11.952 0 00-6.824-2.998 12.078 12.078 0 01.665-6.479L12 14z" />
                  <path strokeLinecap="round" strokeLinejoin="round" d="M21 12v7a2 2 0 01-2 2H5a2 2 0 01-2-2v-7" />
                </svg>
              </div>

              {/* Text Block Stack */}
              <div className="space-y-4 max-w-sm">
                <h3 className="text-xl md:text-2xl font-semibold tracking-tight text-white leading-snug">
                  {item.title}
                </h3>
                <p className="text-gray-300 text-sm md:text-base leading-relaxed font-light">
                  {item.description}
                </p>
              </div>

            </div>
          ))}
        </div>
      </div>

    </section>
  );
};

export default KBHWhatWeDo;