import PageSEO from '../components/PageSEO';
import PublicationsHero from '../components/publications/PublicationsHero';
import PublicationsEmptyState from '../components/publications/PublicationsEmptyState';

export default function Publications() {
  return (
    <div>
      <PageSEO path="/publications" />
      <PublicationsHero />
      <PublicationsEmptyState />
    </div>
  );
}
