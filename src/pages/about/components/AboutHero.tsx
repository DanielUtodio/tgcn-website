const AboutHero: React.FC = () => {
  return (
    <div className="w-full">
      <section className="relative h-[80vh] flex items-center justify-center bg-gray-900 overflow-hidden">
        <div className="absolute inset-0">
          <img src="/hero-revamp.jpg" className="w-full h-full object-cover opacity-60" alt="Team" />
        </div>
        <div className="relative z-10 text-center text-white px-6 max-w-4xl">
          <h1 className="text-5xl md:text-6xl font-bold mb-6">About the God Chasers Nations</h1>
          <p className="text-lg md:text-xl text-gray-200 leading-relaxed">
            Building disciplined, purpose-driven leaders for generational impact. A global movement equipping emerging leaders through structured development and strategic mentorship.
          </p>
        </div>
      </section>
      {/* The Epicenter Tagline */}
      <div className="bg-white py-8 border-b border-gray-100">
        <p className="text-center font-bold text-[#1A2238] tracking-widest text-sm md:text-base px-4">
          WE ARE THE EPICENTER FOR THE END TIME MOVE OF GOD FOR THE NATIONS
        </p>
      </div>
    </div>
  );
};

export default AboutHero;