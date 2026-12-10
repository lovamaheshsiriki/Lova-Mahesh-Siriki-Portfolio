import { useEffect } from 'react';
import ExperienceHero from '../components/experience/ExperienceHero';
import ExperienceTimeline from '../components/experience/ExperienceTimeline';
import AchievementsSection from '../components/experience/AchievementsSection';

export default function Experience() {
  useEffect(() => {
    document.title = 'Experience & Achievements — Lova Mahesh Siriki';
  }, []);

  return (
    <div>
      <ExperienceHero />
      <ExperienceTimeline />
      <AchievementsSection />
    </div>
  );
}
