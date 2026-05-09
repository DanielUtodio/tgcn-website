import React from 'react';

const Cardinals: React.FC = () => {
  const list = [
    { title: "PASSION", text: "WE ARE EXTREMELY PASSIONATE ABOUT GOD HERE." },
    { title: "PLEASURE", text: "OUR PLEASURES ARE DERIVED ONLY FROM SPENDING TIME WITH GOD OUR FATHER..." },
    { title: "COMMITMENT", text: "WE ARE TOTALLY, UTTERLY AND GENUINELY COMMITTED..." },
    { title: "SACRIFICE", text: "WE HAVE SACRIFICED THE TOTALITY OF OUR BEING..." }
  ];

  return (
    <section className="bg-[#111827] text-white py-24 px-6 text-center">
      <h2 className="text-3xl font-bold mb-20 tracking-widest uppercase">
        The Four Cardinals of tGCN's Love for God
      </h2>
      <div className="max-w-5xl mx-auto grid md:grid-cols-2 gap-x-24 gap-y-16 text-left">
        {list.map((c) => (
          <div key={c.title} className="border-l-2 border-yellow-600 pl-8">
            <h3 className="font-black text-xl mb-3 tracking-widest">{c.title}</h3>
            <p className="text-gray-400 text-[11px] leading-relaxed uppercase tracking-widest font-medium">
              {c.text}
            </p>
          </div>
        ))}
      </div>
    </section>
  );
};

export default Cardinals;