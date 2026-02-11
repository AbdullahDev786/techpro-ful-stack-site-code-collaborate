import React from 'react';
import HeroSection from '../components/sections/HeroSection';
import ServicesSection from '../components/sections/ServicesSection';
import AcademySection from '../components/sections/AcademySection';
import WhyChooseUs from '../components/sections/WhyChooseUs';
import TeamSnapshot from '../components/sections/TeamSnapshot';

export default function Home() {
  return (
    <main>
      <HeroSection />
      <ServicesSection />
      <AcademySection />
      <WhyChooseUs />
      <TeamSnapshot />
    </main>
  );
}
