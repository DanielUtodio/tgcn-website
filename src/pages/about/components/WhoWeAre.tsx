const WhoWeAre: React.FC = () => {
  return (
    <section className="py-20 px-6 bg-white">
      <h2 className="text-center text-5xl font-black text-[#333] mb-12 uppercase">Who We Are</h2>
      <div className="max-w-5xl mx-auto relative rounded-[40px] overflow-hidden bg-[#1A2238] p-10 md:p-20 text-center">
        {/* Subtle Background Image Overlay */}
        <div className="absolute inset-0 opacity-20">
          <img src="/who-we-are-bg.jpg" className="w-full h-full object-cover" alt="" />
        </div>
        <div className="relative z-10 text-white leading-loose text-lg md:text-xl space-y-6">
          <p>
            The God Chasers Nations (tGCN) is a kingdom-focused movement for youth development, 
            raising a generation of emerging leaders through seven strategic expressions.
          </p>
          <p className="text-gray-300 text-base md:text-lg">
            We equip them to influence culture, challenge systems, and restore divine order... 
            At tGCN, we believe that transformation does not begin with activity—it begins with accurate understanding.
          </p>
        </div>
      </div>
    </section>
  );
};

export default WhoWeAre;