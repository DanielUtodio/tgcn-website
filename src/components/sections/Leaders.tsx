import React from 'react';
import type { Leader } from '../../types/home';

const leaders: Leader[] = [
  { id: 1, name: "Robert Akinrolabu", role: "Illustrator", imageUrl: "/assets/tgc/tgc-9.jpeg" },
  { id: 2, name: "David Utodio", role: "Digital Designer", imageUrl: "/assets/tgc/tgc-10.jpeg" },
  { id: 3, name: "Adetola Adewayin", role: "Animation/Product Designer", imageUrl: "/assets/tgc/tgc-11.jpeg" },
  { id: 4, name: "Allen Hezekiah Ayoleyi", role: "UI/UX Designer", imageUrl: "/assets/tgc/tgc-12.jpeg" },
];

const Leaders: React.FC = () => {
  return (
    <section className="py-20 px-6 bg-white">
      <div className="max-w-7xl mx-auto">
        <h2 className="text-3xl font-extrabold text-center text-[#1A2238] mb-16 uppercase tracking-tight">
          Meet Our Leaders
        </h2>
        
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {leaders.map((leader) => (
            <div key={leader.id} className="group relative flex flex-col">
              {/* Image Container */}
              <div className="relative aspect-[3/4] overflow-hidden rounded-sm bg-gray-100">
                <img 
                  src={leader.imageUrl} 
                  alt={leader.name}
                  className="w-full h-full object-cover grayscale group-hover:grayscale-0 transition-all duration-500"
                />
                {/* Overlay with Name/Role - visible on design */}
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent flex flex-col justify-end p-6">
                  <p className="text-[10px] text-blue-400 font-bold uppercase mb-1">Meet</p>
                  <h3 className="text-white font-bold text-lg leading-tight">{leader.name}</h3>
                  <p className="text-gray-300 text-[10px] uppercase tracking-widest mt-1">{leader.role}</p>
                </div>
              </div>
              {/* Lorem Ipsum text below as seen in Figma */}
              <div className="mt-4">
                <p className="text-[11px] font-bold text-[#1A2238]">Lorem Ipsum</p>
                <p className="text-[10px] text-gray-400 mt-1">Lorem ipsum, Lorem ipsum, Lorem ipsum</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Leaders;