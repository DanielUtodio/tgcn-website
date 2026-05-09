const MissionVisionBlocks: React.FC = () => {
  return (
    <div className="space-y-24 py-20 px-6 max-w-7xl mx-auto">
      {/* Mission Row */}
      <div className="grid md:grid-cols-2 gap-16 items-center">
        <div className="space-y-6">
          <h2 className="text-5xl font-bold text-[#333]">MISSION</h2>
          <p className="text-gray-600 leading-relaxed text-lg">
            Our Mission. Raising Godly oriented youths that Fears God!. Building a strong network of Influence... 
            to cause a revival and revolution in the governmental, economical, spiritual, financial, social sectors.
          </p>
        </div>
        <div className="rounded-2xl overflow-hidden">
          <img src="/mission-revamp.jpg" alt="Mission" className="w-full h-full object-cover" />
        </div>
      </div>

      {/* Vision Row */}
      <div className="grid md:grid-cols-2 gap-16 items-center">
        <div className="order-2 md:order-1 rounded-2xl overflow-hidden">
          <img src="/vision-revamp.jpg" alt="Vision" className="w-full h-full object-cover" />
        </div>
        <div className="order-1 md:order-2 space-y-6">
          <h2 className="text-5xl font-bold text-[#333]">VISION</h2> {/* Kept spelling from Figma */}
          <p className="text-gray-600 leading-relaxed text-lg">
            To be a leading organization that churns out distinctive, excellent and influential leaders... 
            and all spheres of life all over the world.
          </p>
        </div>
      </div>
    </div>
  );
};

export default MissionVisionBlocks;