import React from 'react';
import KBHHero from './components/KBHHero';
import KBHAbout from './components/KBHAbout';
import KBHMandates from './components/KBHMandates';
import KBHWhatWeDo from './components/KBHWhatWeDo';

const KingdomBusinessHub: React.FC = () => {
  return (
    <div className="bg-white min-h-screen">
      <KBHHero />
      <KBHAbout />
      <KBHMandates />
      <KBHWhatWeDo />
    </div>
  );
};

export default KingdomBusinessHub;