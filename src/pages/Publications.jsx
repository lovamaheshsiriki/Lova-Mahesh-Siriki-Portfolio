import { useEffect } from 'react';
import PublicationsHero from '../components/publications/PublicationsHero';
import PublicationsEmptyState from '../components/publications/PublicationsEmptyState';

export default function Publications() {
  useEffect(() => {
    document.title = 'Research & Publications — Lova Mahesh Siriki';
  }, []);

  return (
    <div>
      <PublicationsHero />
      <PublicationsEmptyState />
    </div>
  );
}
