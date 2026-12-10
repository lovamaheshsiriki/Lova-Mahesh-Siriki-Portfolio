import { useEffect } from 'react';
import ProjectsHero from '../components/projects/ProjectsHero';
import ProjectGrid from '../components/projects/ProjectGrid';

export default function Projects() {
  useEffect(() => {
    document.title = 'Selected Projects — Lova Mahesh Siriki';
  }, []);

  return (
    <div>
      <ProjectsHero />
      <ProjectGrid />
    </div>
  );
}
