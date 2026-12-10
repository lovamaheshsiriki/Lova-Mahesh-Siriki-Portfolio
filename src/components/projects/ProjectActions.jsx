import { useState } from 'react';
import { ChevronDown, ExternalLink, Github } from 'lucide-react';

export default function ProjectActions({
  githubUrl = 'https://github.com/lovamaheshsiriki',
  liveDemoUrl = '#',
  hasDetails = false,
  detailsOpen = false,
  onToggleDetails,
  surface = 'light',
}) {
  const [demoNotice, setDemoNotice] = useState(false);
  const isLight = surface === 'light';

  const isGithubPlaceholder = !githubUrl || githubUrl === '#';
  const isDemoPlaceholder = !liveDemoUrl || liveDemoUrl === '#';

  const handlePlaceholderClick = (event, setNotice) => {
    event.preventDefault();
    if (setNotice) {
      setNotice(true);
      setTimeout(() => setNotice(false), 2000);
    }
  };

  return (
    <div className="space-y-2.5">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex flex-wrap items-center gap-2.5">
          <a
            href={githubUrl || '#'}
            target={isGithubPlaceholder ? undefined : '_blank'}
            rel={isGithubPlaceholder ? undefined : 'noopener noreferrer'}
            onClick={
              isGithubPlaceholder
                ? (event) => handlePlaceholderClick(event)
                : undefined
            }
            aria-label={
              isGithubPlaceholder
                ? 'GitHub Repo (URL pending)'
                : 'Open GitHub Repo'
            }
            className={`group/btn inline-flex items-center gap-2 rounded-full px-4 py-2 text-xs sm:text-[13px] font-medium border transition-all duration-200 ${
              isLight
                ? 'border-[#0B1020] bg-[#0B1020] text-white hover:bg-[#162033] hover:-translate-y-0.5'
                : 'border-white/18 bg-white/[0.06] text-white hover:border-[#8AB8FF] hover:bg-white/[0.12] hover:-translate-y-0.5'
            }`}
          >
            <Github
              className="h-3.5 w-3.5 transition-transform duration-200 group-hover/btn:scale-110"
              aria-hidden="true"
            />
            <span>GitHub Repo</span>
          </a>

          <a
            href={liveDemoUrl || '#'}
            target={isDemoPlaceholder ? undefined : '_blank'}
            rel={isDemoPlaceholder ? undefined : 'noopener noreferrer'}
            onClick={
              isDemoPlaceholder
                ? (event) => handlePlaceholderClick(event, setDemoNotice)
                : undefined
            }
            aria-label={
              isDemoPlaceholder
                ? 'Live Demo (placeholder link — URL coming soon)'
                : 'Open Live Demo'
            }
            className="group/btn inline-flex items-center gap-2 rounded-full border border-[#3985F6] bg-[#3985F6] px-4 py-2 text-xs sm:text-[13px] font-medium text-white transition-all duration-200 hover:bg-[#2b74e4] hover:-translate-y-0.5 shadow-[0_8px_20px_-10px_rgba(57,133,246,0.65)]"
          >
            <span>Live Demo</span>
            <ExternalLink
              className="h-3.5 w-3.5 transition-transform duration-200 group-hover/btn:translate-x-0.5 group-hover/btn:-translate-y-0.5"
              aria-hidden="true"
            />
          </a>
        </div>

        {hasDetails && onToggleDetails && (
          <button
            type="button"
            onClick={onToggleDetails}
            aria-expanded={detailsOpen}
            className={`inline-flex items-center gap-1.5 rounded-full border px-3.5 py-2 text-xs font-medium transition-colors cursor-pointer ${
              isLight
                ? 'border-[#0B1020]/12 bg-white text-[#0B1020] hover:border-[#3985F6]/50 hover:text-[#3985F6]'
                : 'border-white/12 bg-white/[0.03] text-[#8AB8FF] hover:border-[#8AB8FF]/50 hover:text-white'
            }`}
          >
            <span>{detailsOpen ? 'Hide Details' : 'View Project Details'}</span>
            <ChevronDown
              className={`h-3.5 w-3.5 transition-transform duration-200 ${
                detailsOpen ? 'rotate-180' : ''
              }`}
              aria-hidden="true"
            />
          </button>
        )}
      </div>

      {demoNotice && (
        <p
          role="status"
          className={`font-mono-label text-[11px] ${
            isLight ? 'text-[#3985F6]' : 'text-[#8AB8FF]'
          }`}
        >
          Live demo URL placeholder — will open the live deployment once added.
        </p>
      )}
    </div>
  );
}
