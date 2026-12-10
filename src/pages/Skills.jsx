import PageSEO from '../components/PageSEO';
import SkillsHero from '../components/skills/SkillsHero';
import SkillsGrid from '../components/skills/SkillsGrid';

export default function Skills() {
  return (
    <div>
      <PageSEO path="/skills" />
      <SkillsHero />
      <SkillsGrid />
    </div>
  );
}
