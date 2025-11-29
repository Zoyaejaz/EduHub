import React from 'react';
import HeroSection from '../components/HeroSection';
import QuickStats from '../components/QuickStats';
import FeaturesGrid from '../components/FeaturesGrid';
import LiveSessions from '../components/LiveSessions';

function Home({ selectedClass, selectedBoard, setSelectedClass, setSelectedBoard }) {
  return (
    <div className="space-y-8">
      <HeroSection 
        selectedBoard={selectedBoard}
        selectedClass={selectedClass}
        setSelectedBoard={setSelectedBoard}
        setSelectedClass={setSelectedClass}
      />
      <QuickStats />
      <FeaturesGrid />
      <LiveSessions />
    </div>
  );
}

export default Home;