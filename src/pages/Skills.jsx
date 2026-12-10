import { useEffect } from 'react';
import SkillsHero from '../components/skills/SkillsHero';
import SkillsGrid from '../components/skills/SkillsGrid';

export default function Skills() {
  useEffect(() => {
    document.title = 'Technical Skills — Lova Mahesh Siriki';
  }, []);

  return (
    <div>
      <SkillsHero />
      <SkillsGrid />
    </div>
  );
}
