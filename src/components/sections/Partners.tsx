import React from 'react';
import type { Partner } from '../../types/home';

const partners: Partner[] = [
  { id: 1, name: "Kings", logoUrl: "/assets/tgc/tgc-1.jpeg" },
  { id: 2, name: "Bheemz", logoUrl: "/assets/tgc/tgc-2.jpeg" },
  { id: 3, name: "Logo 3", logoUrl: "/assets/tgc/tgc-3.jpeg" },
  { id: 4, name: "Insignia", logoUrl: "/assets/tgc/tgc-4.jpeg" },
  { id: 5, name: "Sabi", logoUrl: "/assets/tgc/tgc-5.jpeg" },
  { id: 6, name: "Logo 6", logoUrl: "/assets/tgc/tgc-6.jpeg" },
];

const Partners: React.FC = () => {
  return (
    <section className="py-20 px-6 bg-[#F9FAFB]">
      <div className="max-w-7xl mx-auto text-center">
        <h2 className="text-3xl font-medium text-[#1A2238] mb-4">Partners & Affiliations</h2>
        <p className="text-gray-500 text-sm mb-12">
          Collaborating with leading organizations and businesses across Nigeria
        </p>

        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
          {partners.map((partner) => (
            <div 
              key={partner.id} 
              className="bg-white p-8 rounded-xl shadow-sm border border-gray-100 flex items-center justify-center grayscale hover:grayscale-0 transition-all cursor-pointer"
            >
              {/* Replace with actual <img> tag when you have assets */}
              <img className="h-15 w-full bg-gray-200 animate-pulse rounded flex items-center justify-center text-[10px] font-bold text-gray-400"
                src={partner.logoUrl}
              />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Partners;