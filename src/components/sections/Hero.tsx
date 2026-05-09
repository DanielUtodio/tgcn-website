const Hero = () => {
  return (
    <section className="relative h-[600px] flex items-center justify-center overflow-hidden">
      {/* Background Image */}
      <div className="absolute inset-0">
        <img 
          src="/assets/tgc/tgc-7.jpeg" 
          className="w-full h-full object-cover"
          alt="Leaders Group" 
        />
        <div className="absolute inset-0 bg-black/60" /> {/* Dark Overlay */}
      </div>

      {/* Navigation Arrows */}
      <button className="absolute left-6 text-white/50 hover:text-white transition hidden md:block">
        <span className="text-4xl">←</span>
      </button>
      <button className="absolute right-6 text-white/50 hover:text-white transition hidden md:block">
        <span className="text-4xl">→</span>
      </button>

      {/* Content */}
      <div className="relative z-10 text-center text-white px-6 max-w-4xl">
        <h1 className="text-4xl md:text-6xl font-extrabold mb-6 tracking-tight">
          Raising Purpose-Driven Leaders for Nations.
        </h1>
        <p className="text-gray-300 text-sm md:text-base max-w-2xl mx-auto leading-relaxed mb-10">
          A global movement equipping emerging leaders in business, media, technology, and culture 
          through discipleship, training, and structured development—rooted in faith, driven by purpose.
        </p>
        
        <div className="flex flex-wrap justify-center gap-4">
          <button className="bg-[#1A2238] hover:bg-black px-8 py-3.5 text-xs font-bold border border-white/20 transition flex items-center">
            Explore Our Expressions <span className="ml-2">→</span>
          </button>
          <button className="border border-white hover:bg-white hover:text-black px-8 py-3.5 text-xs font-bold transition">
            Join Movement
          </button>
        </div>

        {/* Carousel Dots */}
        <div className="flex justify-center mt-12 space-x-2">
          <div className="w-2 h-2 rounded-full bg-red-600" />
          <div className="w-2 h-2 rounded-full bg-white/30" />
        </div>
      </div>
    </section>
  );
};

export default Hero;