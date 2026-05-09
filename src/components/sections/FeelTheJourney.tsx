const FeelTheJourney = () => {
  return (
    <section className="py-20 px-6 max-w-7xl mx-auto">
      <h2 className="text-4xl font-extrabold text-center text-[#1A2238] mb-12 tracking-tight uppercase">
        Feel The Journey
      </h2>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {/* Large Tall Image */}
        <div className="flex flex-col">
          <div className="overflow-hidden rounded-sm aspect-[3/4]">
            <img 
              src="/assets/tgc/tgc-5.jpeg" 
              className="w-full h-full object-cover grayscale hover:grayscale-0 transition duration-700" 
              alt="Journey" 
            />
          </div>
          <p className="mt-3 text-[10px] uppercase tracking-widest text-gray-400 font-bold">Feel The Journey</p>
        </div>

        {/* Two Stacked Images */}
        <div className="flex flex-col gap-6">
          {/* Top Black & White */}
          <div className="flex flex-col">
            <div className="overflow-hidden rounded-sm aspect-video">
              <img 
                src="/assets/tgc/tgc-6.jpeg" 
                className="w-full h-full object-cover grayscale hover:grayscale-0 transition duration-700" 
                alt="Journey" 
              />
            </div>
            <p className="mt-3 text-[10px] uppercase tracking-widest text-gray-400 font-bold">Feel The Journey</p>
          </div>

          {/* Bottom Color Image */}
          <div className="flex flex-col">
            <div className="overflow-hidden rounded-sm aspect-video">
              <img 
                src="/assets/tgc/tgc-7.jpeg" 
                className="w-full h-full object-cover" 
                alt="Journey" 
              />
            </div>
            <p className="mt-3 text-[10px] uppercase tracking-widest text-gray-400 font-bold">Feel The Journey</p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default FeelTheJourney;