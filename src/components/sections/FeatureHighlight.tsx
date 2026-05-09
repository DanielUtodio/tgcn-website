const FeatureHighlight = () => {
  return (
    <section className="bg-brand-blue py-20 px-6 text-white rounded-[2rem] mx-4 my-10 lg:mx-10 overflow-hidden">
      <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
        <div>
          <span className="uppercase tracking-widest text-sm font-semibold opacity-80">Our Impact</span>
          <h2 className="text-4xl md:text-5xl font-bold mt-4 mb-8 leading-tight">
            We don't just build apps, we build businesses.
          </h2>
          <p className="text-blue-100 text-lg mb-10 leading-relaxed">
            From initial wireframes to final production-level code, our process is 
            designed to ensure scalability and user-centric results.
          </p>
          <div className="grid grid-cols-2 gap-8">
            <div>
              <div className="text-4xl font-bold mb-2">98%</div>
              <p className="text-blue-200 text-sm">Client Satisfaction</p>
            </div>
            <div>
              <div className="text-4xl font-bold mb-2">150+</div>
              <p className="text-blue-200 text-sm">Active Projects</p>
            </div>
          </div>
        </div>
        
        <div className="relative">
          <div className="bg-white/10 backdrop-blur-xl rounded-3xl p-4 border border-white/20 transform rotate-3">
             <img 
              src="https://images.unsplash.com/photo-1460925895917-afdab827c52f?q=80&w=2015" 
              className="rounded-2xl shadow-2xl" 
              alt="Dashboard Preview" 
             />
          </div>
        </div>
      </div>
    </section>
  );
};

export default FeatureHighlight;