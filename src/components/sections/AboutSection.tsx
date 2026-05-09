const AboutSection = () => {
  return (
    <section className="py-24 px-6 max-w-7xl mx-auto">
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
        <div className="rounded-lg overflow-hidden shadow-2xl">
          <img src="/assets/tgc/tgc-7.jpeg" alt="About Us" className="w-full h-auto" />
        </div>
        <div>
          <h2 className="text-4xl font-bold text-[#0B1221] mb-6">About Us</h2>
          <p className="text-gray-600 leading-relaxed mb-8 text-sm md:text-base">
            The God Chasers Nations exists to identify, develop, and deploy leaders who will transform 
            their spheres of influence. We combine proven leadership development methodologies with 
            discipleship principles to create leaders of character, competence, and conviction...
          </p>
          <button className="bg-[#1A2238] text-white px-8 py-3 text-xs font-bold flex items-center hover:bg-black transition">
            Read more <span className="ml-2">→</span>
          </button>
        </div>
      </div>
    </section>
  );
};

export default AboutSection;