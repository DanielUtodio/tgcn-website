const members = [
  { name: "Alex Rivera", role: "CEO & Founder", img: "https://i.pravatar.cc/300?img=12" },
  { name: "Sarah Chen", role: "Lead Designer", img: "https://i.pravatar.cc/300?img=32" },
  { name: "James Wilson", role: "Head of Dev", img: "https://i.pravatar.cc/300?img=11" },
];

const TeamSection = () => {
  return (
    <section className="py-24 bg-white px-6">
      <div className="max-w-7xl mx-auto">
        <div className="flex flex-col md:flex-row justify-between items-end mb-16 gap-6">
          <div>
            <h2 className="text-3xl md:text-5xl font-bold text-brand-dark mb-4">Our Creative Team</h2>
            <p className="text-gray-600 max-w-lg">Dedicated professionals working together to deliver high-quality results.</p>
          </div>
          <div className="h-[2px] flex-grow bg-gray-100 mx-8 hidden lg:block mb-4" />
          <button className="text-brand-blue font-bold hover:underline">See All Members →</button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {members.map((m, i) => (
            <div key={i} className="group cursor-pointer">
              <div className="relative overflow-hidden rounded-2xl mb-6 aspect-[4/5]">
                <img 
                  src={m.img} 
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110" 
                  alt={m.name} 
                />
                <div className="absolute inset-0 bg-brand-blue/20 opacity-0 group-hover:opacity-100 transition-opacity" />
              </div>
              <h3 className="text-xl font-bold text-brand-dark">{m.name}</h3>
              <p className="text-gray-500">{m.role}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default TeamSection;