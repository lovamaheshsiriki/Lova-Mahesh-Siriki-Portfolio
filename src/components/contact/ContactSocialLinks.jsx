import { ArrowUpRight, Github, Linkedin, MessageCircle } from 'lucide-react';
import { profileData } from '../../data/profile';

export default function ContactSocialLinks() {
  return (
    <div className="space-y-3">
      <p className="font-mono-label text-xs text-[#3985F6]">
        Social &amp; Messaging Channels
      </p>

      <div className="grid grid-cols-1 sm:grid-cols-3 lg:grid-cols-1 xl:grid-cols-3 gap-3">
        <a
          href={profileData.contact.whatsappUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="group flex items-center justify-between rounded-xl border border-[#0B1020]/12 bg-white px-4 py-3 text-sm font-medium text-[#0B1020] transition-all duration-200 hover:border-emerald-600/45 hover:text-emerald-700"
        >
          <span className="inline-flex items-center gap-2">
            <MessageCircle className="h-4 w-4 text-emerald-600" aria-hidden="true" />
            <span>WhatsApp</span>
          </span>
          <ArrowUpRight
            className="h-3.5 w-3.5 text-[#475569] transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
            aria-hidden="true"
          />
        </a>

        <a
          href={profileData.contact.github}
          target="_blank"
          rel="noopener noreferrer"
          className="group flex items-center justify-between rounded-xl border border-[#0B1020]/12 bg-white px-4 py-3 text-sm font-medium text-[#0B1020] transition-all duration-200 hover:border-[#3985F6]/45 hover:text-[#3985F6]"
        >
          <span className="inline-flex items-center gap-2">
            <Github className="h-4 w-4" aria-hidden="true" />
            <span>GitHub</span>
          </span>
          <ArrowUpRight
            className="h-3.5 w-3.5 text-[#475569] transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
            aria-hidden="true"
          />
        </a>

        <a
          href={profileData.contact.linkedin}
          target="_blank"
          rel="noopener noreferrer"
          className="group flex items-center justify-between rounded-xl border border-[#0B1020]/12 bg-white px-4 py-3 text-sm font-medium text-[#0B1020] transition-all duration-200 hover:border-[#3985F6]/45 hover:text-[#3985F6]"
        >
          <span className="inline-flex items-center gap-2">
            <Linkedin className="h-4 w-4 text-[#0A66C2]" aria-hidden="true" />
            <span>LinkedIn</span>
          </span>
          <ArrowUpRight
            className="h-3.5 w-3.5 text-[#475569] transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
            aria-hidden="true"
          />
        </a>
      </div>
    </div>
  );
}
