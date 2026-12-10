import { Link } from 'react-router-dom';
import { ArrowUpRight } from 'lucide-react';
import { navLinks } from '../data/navigation';
import { profileData } from '../data/profile';
import SocialLinks from './SocialLinks';

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="relative border-t border-white/10 bg-[#0B1020] text-[#F5F6F8]">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-10 py-14 sm:py-16">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-8">
          {/* Left Identity */}
          <div className="lg:col-span-5">
            <div className="flex items-center gap-3">
              <span className="flex h-10 w-10 items-center justify-center rounded-lg border border-[#3985F6]/40 bg-[#101827] font-display text-xs font-bold tracking-wider text-white">
                {profileData.initials}
              </span>
              <div>
                <p className="font-display text-base font-semibold text-white">
                  {profileData.name}
                </p>
                <p className="font-mono-label text-xs text-[#929EAF]">
                  {profileData.education.institution} · {profileData.education.expectedGraduation}
                </p>
              </div>
            </div>

            <p className="mt-5 max-w-md text-sm leading-[1.7] text-[#929EAF]">
              {profileData.education.degree} ({profileData.education.specialization}). Exploring
              software engineering, machine learning, deep learning, and computer vision.
            </p>

            <div className="mt-6">
              <SocialLinks surface="dark" showCopyEmail />
            </div>
          </div>

          {/* Navigation Links */}
          <div className="lg:col-span-4">
            <p className="font-mono-label text-xs text-[#8AB8FF]">Navigation</p>
            <ul className="mt-4 grid grid-cols-2 gap-y-2.5 gap-x-4">
              {navLinks.map((link) => (
                <li key={link.path}>
                  <Link
                    to={link.path}
                    className="inline-flex items-center gap-1 text-sm text-[#929EAF] transition-colors hover:text-white"
                  >
                    <span>{link.label}</span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Direct Contact Card */}
          <div className="lg:col-span-3">
            <p className="font-mono-label text-xs text-[#8AB8FF]">Get in Touch</p>
            <div className="mt-4 rounded-xl border border-white/10 bg-[#101827]/80 p-4">
              <p className="text-xs text-[#929EAF]">Primary Email</p>
              <a
                href={`mailto:${profileData.contact.email}`}
                className="mt-1 inline-flex items-center gap-1.5 break-all text-sm font-medium text-white hover:text-[#8AB8FF] transition-colors"
              >
                <span>{profileData.contact.email}</span>
                <ArrowUpRight className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
              </a>
            </div>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="mt-12 flex flex-col gap-3 border-t border-white/10 pt-6 sm:flex-row sm:items-center sm:justify-between text-xs text-[#929EAF]">
          <p>© {currentYear} {profileData.name}. Designed and engineered from scratch.</p>
          <p className="font-mono-label">React · Tailwind CSS · Motion</p>
        </div>
      </div>
    </footer>
  );
}
