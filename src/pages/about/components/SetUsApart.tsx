const SetUsApart: React.FC = () => {
  const principles = [
    { num: "1", text: "What sets us apart is our commitment to structure over hype. We translate Kingdom truth into practical systems that shape real lives and real influence." },
    { num: "2", text: "What sets us apart is our commitment to structure over hype. We translate Kingdom truth into practical systems that shape real lives and real influence." },
    { num: "3", text: "We are not just raising believers. We are raising leaders. Our focus is to develop individuals who can influence culture, challenge systems, and establish divine order." }
  ];

  return (
    <section className="py-24 bg-white px-6">
      <div className="text-center mb-16">
        <h2 className="text-4xl font-bold text-[#1A2238] mb-4">What Set Us Apart</h2>
        <p className="text-gray-500">Core principles that define how we develop transformational leaders</p>
      </div>
      <div className="max-w-7xl mx-auto grid md:grid-cols-3 gap-6">
        {principles.map((item) => (
          <div key={item.num} className="bg-[#1A2238] rounded-2xl p-10 text-white flex flex-col items-center text-center shadow-xl">
            <span className="text-4xl font-bold mb-8 opacity-80">{item.num}</span>
            <p className="text-sm leading-relaxed text-gray-300">{item.text}</p>
          </div>
        ))}
      </div>
    </section>
  );
};

export default SetUsApart;