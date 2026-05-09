import Hero from '../components/sections/Hero';
import AboutSection from '../components/sections/AboutSection';
import ImpactSection from '../components/sections/ImpactSection';
import FeelTheJourney from '../components/sections/FeelTheJourney';
import ImpactMade from '../components/sections/ImpactMade';
import Leaders from '../components/sections/Leaders';
import Partners from '../components/sections/Partners';
const Home = () => {
  return (
    <div className="animate-fadeIn">
      <Hero />
      <AboutSection />
        <div className="bg-[#F4F4F4] py-4 text-center">
          <p className="text-[10px] md:text-xs font-bold tracking-widest text-[#0B1221] uppercase">
            We are the epicenter for the end time move of God for the nations
          </p>
  </div>
      <ImpactSection />
      <FeelTheJourney />
      <ImpactMade />
      <Leaders />
      <Partners />
      {/* Add more sections here as you code them */}
    </div>
  );
};

export default Home;