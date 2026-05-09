import React from 'react';

const KBHMandates: React.FC = () => {
  const objectiveList = [
    "Global Excellence and Dominion",
    "Network of Kingdom-Minded Business Owners",
    "Cultivation of Kingdom Business Principles",
    "Skills Empowerment for Business Dominance",
    "Promotion of Healthy Business Relationships and Partnerships",
    "Empowerment of Kingdom Entrepreneurs"
  ];

  return (
    <section className="bg-[#111827] py-20 px-6 md:px-12 lg:px-20 text-white">
      <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-16 items-start">
        
        {/* Left Column: Objectives List */}
        <div className="space-y-10">
          <h2 className="text-3xl md:text-4xl font-bold tracking-tight uppercase">
            OBJECTIVES
          </h2>
          
          <ul className="space-y-6">
            {objectiveList.map((item, index) => (
              <li 
                key={index} 
                className="text-gray-400 text-lg md:text-xl font-normal hover:text-white transition-colors duration-300"
              >
                {item}
              </li>
            ))}
          </ul>
        </div>

        {/* Right Column: Mission & Vision Cards */}
        <div className="space-y-8">
          {/* Vision Card */}
          <div className="bg-[#1f2937] p-8 md:p-12 rounded-sm border border-white/5 shadow-xl">
            <h3 className="text-2xl font-bold uppercase mb-4 tracking-wide">
              OUR VISION
            </h3>
            <p className="text-gray-300 text-lg leading-relaxed font-light">
              To be the central network hub for all Kingdom entrepreneurs who desire to control the economy of Nations.
            </p>
          </div>

          {/* Mission Card */}
          <div className="bg-[#1f2937] p-8 md:p-12 rounded-sm border border-white/5 shadow-xl">
            <h3 className="text-2xl font-bold uppercase mb-4 tracking-wide">
              OUR MISSION
            </h3>
            <p className="text-gray-300 text-lg leading-relaxed font-light">
              Restoring the Wealth of the Nations to God's People.
            </p>
            <span className="block mt-4 text-[#722F37] font-semibold tracking-widest text-sm uppercase">
              Isa 60:3-5
            </span>
          </div>
        </div>

      </div>
    </section>
  );
};

export default KBHMandates;