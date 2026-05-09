const coreValues = [
  {
    title: "Servanthood",
    text: "Leadership at SLTI is defined not by the power one holds but by the service one renders. Authority flows to those who demonstrate the highest degree of intentional, sacrificial service to others and to the mission."
  },
  {
    title: "Excellence",
    text: "Mediocrity has no place in kingdom governance. SLTI holds its programs, personnel, and graduates to the highest standards of quality — recognizing that excellence is both a spiritual discipline and a strategic advantage."
  },
  {
    title: "Integrity",
    text: "Character is the non-negotiable currency of leadership. SLTI produces leaders whose public performance is consistent with their private conviction — understanding that sustained influence is built on trust, not talent alone."
  },
  {
    title: "Kingdom Intelligence",
    text: "Leadership without a kingdom frame is incomplete. SLTI equips leaders to interpret every challenge, opportunity, and system through the lens of God's purposes — bringing divine wisdom to earthly complexity."
  }
];

const SLTICoreValues: React.FC = () => {
  return (
    <section className="bg-gray-50 py-24 px-6 md:px-12">
      <div className="max-w-7xl mx-auto">
        <h2 className="text-5xl font-black text-[#1A2238] mb-16 uppercase">core values</h2>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {coreValues.map((value, i) => (
            <div key={i} className="bg-[#E5E7EB] p-8 rounded-3xl shadow-sm flex flex-col justify-between min-h-[400px]">
              <div className="space-y-6">
                <div className="flex justify-between items-center">
                  <h3 className="text-xl font-bold text-[#1A2238]">{value.title}</h3>
                  <div className="w-6 h-6 rounded-full bg-pink-600 flex items-center justify-center">
                    <span className="text-white text-[10px]">→</span>
                  </div>
                </div>
                <p className="text-gray-600 leading-relaxed text-sm">
                  {value.text}
                </p>
              </div>
              {/* Abstract decorative graphic at bottom */}
              <div className="h-12 w-full opacity-20 bg-[url('/assets/slti/pattern.svg')] bg-repeat-x bg-bottom" />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default SLTICoreValues;