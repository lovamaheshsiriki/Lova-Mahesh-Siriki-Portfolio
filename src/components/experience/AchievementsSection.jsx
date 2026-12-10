import AnimatedSection from '../AnimatedSection';
import SectionHeading from '../SectionHeading';
import AchievementCard from './AchievementCard';
import { achievementsData } from '../../data/achievements';

export default function AchievementsSection() {
  return (
    <section className="relative bg-[#101827] text-[#F5F6F8] border-b border-white/10">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-10 py-20 sm:py-24">
        <AnimatedSection>
          <SectionHeading
            index="B"
            eyebrow="Recognition & Competitions"
            title="Hackathons & Achievements"
            surface="dark"
          />
        </AnimatedSection>

        <div className="mt-12 grid grid-cols-1 gap-6 lg:grid-cols-12">
          {achievementsData.map((achievement, idx) => (
            <AchievementCard
              key={achievement.id}
              achievement={achievement}
              delay={idx * 0.08}
              className={
                idx === 0 ? 'lg:col-span-12' : 'lg:col-span-6'
              }
            />
          ))}
        </div>
      </div>
    </section>
  );
}
