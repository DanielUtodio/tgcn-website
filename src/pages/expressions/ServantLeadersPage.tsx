import {
    SLTIHero,
    SLTIMissionVision,
    SLTICoreValues,
    SLTIWhoWeServe,
    SLTIPrograms,
    SLTITestimonials
} from './slti/index'




const ServantLeadersPage: React.FC = () => {
  return (
    <main className="w-full min-h-screen font-sans selection:bg-[#722F37] selection:text-white">
      {/* 1. Black Hero Section */}
      <SLTIHero />
      
      {/* 2. Vision & Mission Jigsaw */}
      <SLTIMissionVision />
      
      {/* 3. Gray Core Values Cards */}
      <SLTICoreValues />
      
      {/* 4. Who We Serve Split Section */}
      <SLTIWhoWeServe />
      
      {/* 5. Programs & Services Grid */}
      <SLTIPrograms />
      
      {/* 6. Testimonials Slider */}
      <SLTITestimonials />
      
      {/* 7. Footer Transition (Optional) */}
      <footer className="bg-[#111827] py-20 px-6 text-center">
        <p className="text-gray-500 uppercase tracking-widest text-xs">
          The God Chasers Nation © 2026
        </p>
      </footer>
    </main>
  );
};

export default ServantLeadersPage;