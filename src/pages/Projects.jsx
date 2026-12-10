import PageSEO from '../components/PageSEO';
import ProjectsHero from '../components/projects/ProjectsHero';
import ProjectGrid from '../components/projects/ProjectGrid';

export default function Projects() {
  return (
    <div>
      <PageSEO path="/projects" />
      <ProjectsHero />
      <ProjectGrid />
    </div>
  );
}
