import PageSEO from '../components/PageSEO';
import ExperienceHero from '../components/experience/ExperienceHero';
import ExperienceTimeline from '../components/experience/ExperienceTimeline';
import AchievementsSection from '../components/experience/AchievementsSection';

export default function Experience() {
  return (
    <div>
      <PageSEO path="/experience" />
      <ExperienceHero />
      <ExperienceTimeline />
      <AchievementsSection />
    </div>
  );
}
