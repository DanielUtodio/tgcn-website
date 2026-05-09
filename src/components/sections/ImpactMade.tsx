const ImpactMade = () => {
  return (
    <section className="relative bg-[#1A2238] py-24 px-6 overflow-hidden flex flex-col items-center justify-center">
      
      {/* Background Watermark Text */}
      <div className="absolute inset-0 flex items-center justify-center pointer-events-none select-none">
        <h2 className="text-[12vw] font-black text-white/[0.03] tracking-tighter leading-none">
          TESTIMONIALS
        </h2>
      </div>

      <div className="relative z-10 max-w-3xl text-center">
        <h3 className="text-white font-bold uppercase tracking-widest text-sm mb-12">
          Impact Made
        </h3>

        {/* Content Wrapper */}
        <div className="relative">
          {/* Quote Marks */}
          <span className="absolute -top-10 -left-10 text-4xl text-white opacity-80">“</span>
          <span className="absolute -bottom-10 -right-10 text-4xl text-white opacity-80 rotate-180">“</span>

          {/* Profile Image */}
          <div className="mb-6 flex justify-center">
            <div className="w-20 h-20 rounded-full border-2 border-white/20 p-1">
              <img 
                src="/assets/tgc/tgc-7.jpeg" 
                className="w-full h-full rounded-full object-cover" 
                alt="Ibrahim Ajose" 
              />
            </div>
          </div>

          <h4 className="text-white font-bold mb-4">Ibrahim Ajose</h4>
          
          <p className="text-gray-400 text-sm md:text-base leading-relaxed italic">
            "Lorem ipsum dolor sit amet consectetur. Aliquet turpis nec in ipsum nisi 
            scelerisque nisl. At libero mi nisl eu ac nunc. Non bibendum nunc sed mi. 
            Lorem ipsum dolor sit amet consectetur. Aliquet turpis nec in ipsum nisi 
            scelerisque nisl."
          </p>

          {/* Slider Dots */}
          <div className="flex justify-center mt-10 space-x-2">
            <div className="w-6 h-1.5 rounded-full bg-blue-600" />
            <div className="w-2 h-1.5 rounded-full bg-gray-600" />
            <div className="w-2 h-1.5 rounded-full bg-gray-600" />
          </div>
        </div>
      </div>
    </section>
  );
};

export default ImpactMade;