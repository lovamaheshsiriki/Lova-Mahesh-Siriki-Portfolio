import { useEffect } from 'react';
import { ArrowLeft, Layers } from 'lucide-react';
import Button from '../components/Button';

/**
 * Temporary Phase 2 route placeholder for secondary pages.
 * Full implementations of About, Skills, Projects, Publications, Experience,
 * and Contact are scheduled for Phase 3 after Homepage approval.
 */
export default function PhasePlaceholder({ title }) {
  useEffect(() => {
    document.title = `${title} — Lova Mahesh Siriki`;
  }, [title]);

  return (
    <section className="relative min-h-[72vh] flex items-center bg-[#0B1020] text-[#F5F6F8] bg-architectural-grid">
      <div className="mx-auto max-w-3xl px-4 sm:px-6 py-20 text-center">
        <span className="inline-flex items-center gap-2 rounded-full border border-[#3985F6]/30 bg-[#3985F6]/10 px-3.5 py-1.5 font-mono-label text-xs text-[#8AB8FF]">
          <Layers className="h-3.5 w-3.5" aria-hidden="true" />
          <span>Phase 3 — Scheduled After Homepage Approval</span>
        </span>

        <h1 className="mt-6 font-display text-3xl sm:text-5xl font-bold tracking-[-0.03em] text-white">
          {title} Page
        </h1>

        <p className="mt-4 text-base leading-[1.7] text-[#929EAF]">
          In accordance with the staged development workflow, the homepage is currently ready for
          your review. Once approved, the full <span className="text-white">{title}</span> page
          will be built in Phase 3 using this shared design system.
        </p>

        <div className="mt-8 flex justify-center">
          <Button to="/" variant="primary" size="md" icon={ArrowLeft}>
            Back to Homepage
          </Button>
        </div>
      </div>
    </section>
  );
}
