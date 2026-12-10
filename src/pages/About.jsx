import { useEffect } from 'react';
import AboutHero from '../components/about/AboutHero';
import AboutIntroduction from '../components/about/AboutIntroduction';
import EducationSection from '../components/about/EducationSection';
import InterestSection from '../components/about/InterestSection';
import ApproachSection from '../components/about/ApproachSection';
import FutureGoalsSection from '../components/about/FutureGoalsSection';

export default function About() {
  useEffect(() => {
    document.title = 'About Me — Lova Mahesh Siriki';
  }, []);

  return (
    <div>
      <AboutHero />
      <AboutIntroduction />
      <EducationSection />
      <InterestSection />
      <ApproachSection />
      <FutureGoalsSection />
    </div>
  );
}
