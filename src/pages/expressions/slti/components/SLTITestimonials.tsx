const testimonials = [
  { name: "Olajide S", text: "Attending the Excellence in Leadership Conference was a game-changer for me. The insights I gained from the speakers were nothing short of transformational." },
  { name: "Stella U", text: "I've been to numerous conferences, but none compare to the Excellence in Leadership Conference at Daystar. I applied what I learned here to my career..." },
  { name: "Chibuzor M", text: "As a leader, I'm constantly seeking ways to improve. This conference exceeded my expectations. The best part for me was the energy and enthusiasm..." },
  { name: "Akintunde A", text: "I can't express how grateful I am for attending this conference. The knowledge, motivation, and friendships empowers you to lead with excellence." },
  { name: "Uche O", text: "The Excellence in Leadership Conference is a catalyst for personal and professional growth. I left with actionable strategies and a clearer vision." }
];

const SLTITestimonials: React.FC = () => {
  return (
    <section className="bg-gray-50 py-24 px-6 overflow-hidden">
      <div className="max-w-7xl mx-auto">
        <h2 className="text-3xl md:text-4xl font-bold text-[#003366] mb-16 text-center">
          What People Say?
        </h2>
        
        <div className="flex flex-nowrap md:grid md:grid-cols-5 gap-6 overflow-x-auto pb-8 snap-x">
          {testimonials.map((t, i) => (
            <div key={i} className="min-w-[280px] bg-white p-8 rounded-2xl shadow-xl shadow-gray-200/50 flex flex-col items-center text-center snap-center">
              {/* Red Flame Icon */}
              <div className="mb-6">
                <svg width="40" height="40" viewBox="0 0 40 40" fill="none">
                  <path d="M20 2C20 2 28 10 28 18C28 26 20 34 20 34C20 34 12 26 12 18C12 10 20 2Z" fill="#E11D48" />
                </svg>
              </div>
              <h4 className="text-[#003366] font-bold mb-4">{t.name}</h4>
              <p className="text-gray-500 text-sm leading-relaxed">{t.text}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default SLTITestimonials;