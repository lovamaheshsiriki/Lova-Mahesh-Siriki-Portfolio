import { useState } from 'react';
import { Check, Copy, Mail, Phone } from 'lucide-react';
import AnimatedSection from '../AnimatedSection';
import ContactSocialLinks from './ContactSocialLinks';
import { profileData } from '../../data/profile';

export default function ContactInformation() {
  const [copied, setCopied] = useState(false);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(profileData.contact.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2200);
    } catch {
      window.location.href = `mailto:${profileData.contact.email}`;
    }
  };

  return (
    <AnimatedSection className="space-y-8">
      <div>
        <span className="font-mono-label text-xs text-[#3985F6]">
          Reach Out Directly
        </span>
        <h2 className="mt-3 font-display text-3xl sm:text-4xl font-semibold tracking-[-0.03em] text-[#0B1020]">
          Let&apos;s start a conversation.
        </h2>
        <p className="mt-4 text-base leading-[1.75] text-[#475569]">
          Choose the channel that works best for you—send a message directly via
          WhatsApp or open a prefilled draft in your email client.
        </p>
      </div>

      {/* Contact Details Ledger */}
      <div className="divide-y divide-[#0B1020]/10 border-y border-[#0B1020]/10">
        {/* Email Row */}
        <div className="py-5 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
          <div className="flex items-start gap-3.5 min-w-0">
            <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-[#0B1020]/10 bg-white text-[#3985F6]">
              <Mail className="h-4.5 w-4.5" aria-hidden="true" />
            </div>
            <div className="min-w-0">
              <p className="font-mono-label text-[11px] text-[#475569]">Email</p>
              <a
                href={`mailto:${profileData.contact.email}`}
                className="mt-0.5 block break-all font-display text-base sm:text-lg font-semibold text-[#0B1020] hover:text-[#3985F6] transition-colors"
              >
                {profileData.contact.email}
              </a>
            </div>
          </div>

          <button
            type="button"
            onClick={handleCopyEmail}
            className={`inline-flex w-fit shrink-0 items-center gap-1.5 rounded-full border px-3.5 py-2 text-xs font-medium transition-colors cursor-pointer ${
              copied
                ? 'border-emerald-600/35 bg-emerald-50 text-emerald-700'
                : 'border-[#0B1020]/12 bg-white text-[#0B1020] hover:border-[#3985F6]/50 hover:text-[#3985F6]'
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
                <span>Copy</span>
              </>
            )}
          </button>
        </div>

        {/* Phone / WhatsApp Row */}
        <div className="py-5 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
          <div className="flex items-start gap-3.5">
            <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-[#0B1020]/10 bg-white text-[#3985F6]">
              <Phone className="h-4.5 w-4.5" aria-hidden="true" />
            </div>
            <div>
              <p className="font-mono-label text-[11px] text-[#475569]">
                Phone / WhatsApp
              </p>
              <a
                href={profileData.contact.phoneHref}
                className="mt-0.5 block font-display text-base sm:text-lg font-semibold text-[#0B1020] hover:text-[#3985F6] transition-colors"
              >
                {profileData.contact.phone}
              </a>
            </div>
          </div>

          <a
            href={profileData.contact.phoneHref}
            className="inline-flex w-fit items-center gap-1.5 rounded-full border border-[#0B1020]/12 bg-white px-3.5 py-2 text-xs font-medium text-[#0B1020] hover:border-[#3985F6]/50 hover:text-[#3985F6] transition-colors"
          >
            Call Directly
          </a>
        </div>
      </div>

      <ContactSocialLinks />
    </AnimatedSection>
  );
}
