const SLTIPrograms: React.FC = () => {
  return (
    <section className="bg-white py-24 px-6 md:px-12 lg:px-20">
      <div className="max-w-7xl mx-auto">
        <h2 className="text-4xl font-bold text-[#1A2238] mb-12 uppercase tracking-tight">
          PROGRAMS & SERVICES
        </h2>
        
        {/* Dynamic Grid matching the Figma Layout */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-4 h-auto md:h-[700px]">
          {/* Left: Large Vertical Image */}
          <div className="md:col-span-7 h-full">
            <img 
              src="/assets/slti/program-main.jpg" 
              alt="Conference speaker" 
              className="w-full h-full object-cover rounded-3xl"
            />
          </div>

          {/* Right: Stacked Images */}
          <div className="md:col-span-5 grid grid-rows-2 gap-4 h-full">
            {/* Top Right: Full Width */}
            <div className="row-span-1">
              <img 
                src="/assets/slti/program-worship.jpg" 
                alt="Worship session" 
                className="w-full h-full object-cover rounded-3xl"
              />
            </div>
            {/* Bottom Right: Two Columns */}
            <div className="grid grid-cols-2 gap-4">
              <img 
                src="/assets/slti/program-audience-1.jpg" 
                alt="Audience smiling" 
                className="w-full h-full object-cover rounded-3xl"
              />
              <img 
                src="/assets/slti/program-audience-2.jpg" 
                alt="Audience taking notes" 
                className="w-full h-full object-cover rounded-3xl"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default SLTIPrograms;