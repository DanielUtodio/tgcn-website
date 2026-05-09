const ImpactSection = () => {
  return (
    <section className="bg-[#0B1221] py-24 px-6 text-white">
      <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
        <div className="order-2 lg:order-1">
          <h2 className="text-3xl md:text-4xl font-bold mb-6 text-gray-300">View our Impact Report</h2>
          <p className="text-gray-400 text-sm leading-relaxed mb-8">
            Lorem ipsum dolor sit amet consectetur. Sed massa vestibulum aenean non semper at. 
            Vitae velit elit porttitor sed aenean lectus amet scelerisque arcu. Neque diam augue 
            nibh nullam convallis. Non et scelerisque morbi lacus in et.
          </p>
          <button className="bg-blue-700 hover:bg-blue-600 px-6 py-3 text-xs font-bold rounded-sm transition">
            Read more +
          </button>
        </div>
        <div className="order-1 lg:order-2 rounded-lg overflow-hidden shadow-2xl">
          <img src="/assets/tgc/tgc-7.jpeg" alt="Impact" className="w-full h-auto opacity-90" />
        </div>
      </div>
    </section>
  );
};

export default ImpactSection;