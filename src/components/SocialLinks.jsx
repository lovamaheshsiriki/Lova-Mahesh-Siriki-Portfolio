import { useState } from 'react';
import { Github, Linkedin, Mail, Check, Copy } from 'lucide-react';
import { profileData } from '../data/profile';

export default function SocialLinks({
  surface = 'dark',
  showCopyEmail = false,
  className = '',
}) {
  const [copied, setCopied] = useState(false);
  const isLight = surface === 'light';

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(profileData.contact.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2200);
    } catch {
      window.location.href = `mailto:${profileData.contact.email}`;
    }
  };

  const itemClasses = isLight
    ? 'border-[#0B1020]/12 bg-white text-[#0B1020] hover:border-[#3985F6]/50 hover:text-[#3985F6]'
    : 'border-white/12 bg-white/[0.03] text-[#F5F6F8] hover:border-[#8AB8FF]/45 hover:bg-[#3985F6]/10 hover:text-[#8AB8FF]';

  return (
    <div className={`flex flex-wrap items-center gap-2.5 ${className}`}>
      <a
        href={profileData.contact.github}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="GitHub profile of Lova Mahesh Siriki"
        className={`inline-flex items-center gap-2 rounded-full border px-3.5 py-2 text-sm font-medium transition-all duration-200 ${itemClasses}`}
      >
        <Github className="h-4 w-4" aria-hidden="true" />
        <span>GitHub</span>
      </a>

      <a
        href={profileData.contact.linkedin}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="LinkedIn profile of Lova Mahesh Siriki"
        className={`inline-flex items-center gap-2 rounded-full border px-3.5 py-2 text-sm font-medium transition-all duration-200 ${itemClasses}`}
      >
        <Linkedin className="h-4 w-4" aria-hidden="true" />
        <span>LinkedIn</span>
      </a>

      <a
        href={`mailto:${profileData.contact.email}`}
        aria-label={`Send email to ${profileData.contact.email}`}
        className={`inline-flex items-center gap-2 rounded-full border px-3.5 py-2 text-sm font-medium transition-all duration-200 ${itemClasses}`}
      >
        <Mail className="h-4 w-4" aria-hidden="true" />
        <span>Email</span>
      </a>

      {showCopyEmail && (
        <button
          type="button"
          onClick={handleCopyEmail}
          aria-label="Copy email address"
          className={`inline-flex items-center gap-2 rounded-full border px-3.5 py-2 text-sm font-medium transition-all duration-200 cursor-pointer ${
            copied
              ? 'border-emerald-500/40 bg-emerald-500/10 text-emerald-400'
              : itemClasses
          }`}
        >
          {copied ? (
            <>
              <Check className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Copied</span>
            </>
          ) : (
            <>
              <Copy className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Copy Email</span>
            </>
          )}
        </button>
      )}
    </div>
  );
}
