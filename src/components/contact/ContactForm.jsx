import { useState } from 'react';
import { motion, useReducedMotion } from 'motion/react';
import { AlertCircle, CheckCircle2, Mail, MessageCircle } from 'lucide-react';
import AnimatedSection from '../AnimatedSection';
import {
  buildMailtoUrl,
  buildWhatsAppUrl,
  validateContactForm,
} from '../../utils/contact';

export default function ContactForm() {
  const [formState, setFormState] = useState({
    name: '',
    email: '',
    message: '',
  });
  const [errors, setErrors] = useState({});
  const [channelFeedback, setChannelFeedback] = useState(null);
  const shouldReduceMotion = useReducedMotion();

  const handleChange = (field) => (event) => {
    const value = event.target.value;
    setFormState((prev) => ({ ...prev, [field]: value }));
    if (errors[field]) {
      setErrors((prev) => ({ ...prev, [field]: undefined }));
    }
    if (channelFeedback) {
      setChannelFeedback(null);
    }
  };

  const handleWhatsAppSubmit = (event) => {
    event.preventDefault();
    const result = validateContactForm(formState);
    if (!result.isValid) {
      setErrors(result.errors);
      setChannelFeedback(null);
      return;
    }

    setErrors({});
    const whatsappUrl = buildWhatsAppUrl(result.cleanValues);
    window.open(whatsappUrl, '_blank', 'noopener,noreferrer');
    setChannelFeedback({
      channel: 'whatsapp',
      text: 'WhatsApp has been opened with your prefilled message. Please review the message and press Send inside WhatsApp to complete delivery.',
    });
  };

  const handleEmailSubmit = (event) => {
    event.preventDefault();
    const result = validateContactForm(formState);
    if (!result.isValid) {
      setErrors(result.errors);
      setChannelFeedback(null);
      return;
    }

    setErrors({});
    const mailtoUrl = buildMailtoUrl(result.cleanValues);
    window.location.href = mailtoUrl;
    setChannelFeedback({
      channel: 'email',
      text: 'Your default email application has been triggered with a prefilled draft. Please review and click Send in your email client to deliver your message.',
    });
  };

  const inputBaseClass = (hasError) =>
    `w-full rounded-xl border bg-[#F5F6F8] px-4 py-3 text-sm sm:text-[15px] text-[#0B1020] placeholder:text-[#929EAF] transition-all duration-200 focus:bg-white focus:outline-none focus:ring-2 ${
      hasError
        ? 'border-rose-500 focus:border-rose-500 focus:ring-rose-500/20'
        : 'border-[#0B1020]/12 focus:border-[#3985F6] focus:ring-[#3985F6]/20'
    }`;

  return (
    <AnimatedSection delay={0.08}>
      <div className="rounded-3xl border border-[#0B1020]/10 bg-white p-6 sm:p-9 shadow-[0_18px_50px_-30px_rgba(11,16,32,0.22)]">
        <div className="border-b border-[#0B1020]/10 pb-5">
          <span className="font-mono-label text-xs text-[#3985F6]">
            Compose Message
          </span>
          <h3 className="mt-2 font-display text-2xl font-semibold tracking-[-0.025em] text-[#0B1020]">
            Send via WhatsApp or Email
          </h3>
          <p className="mt-1.5 text-sm text-[#475569]">
            Fill in your details below, then choose your preferred app to review
            and manually send your message.
          </p>
        </div>

        <form noValidate className="mt-6 space-y-5">
          {/* Your Name */}
          <div>
            <label
              htmlFor="contact-name"
              className="block text-sm font-medium text-[#0B1020] mb-2"
            >
              Your Name <span className="text-[#3985F6]">*</span>
            </label>
            <input
              id="contact-name"
              name="name"
              type="text"
              autoComplete="name"
              required
              placeholder="Enter your full name"
              value={formState.name}
              onChange={handleChange('name')}
              aria-invalid={Boolean(errors.name)}
              aria-describedby={errors.name ? 'contact-name-error' : undefined}
              className={inputBaseClass(Boolean(errors.name))}
            />
            {errors.name && (
              <p
                id="contact-name-error"
                role="alert"
                className="mt-1.5 inline-flex items-center gap-1.5 text-xs font-medium text-rose-600"
              >
                <AlertCircle className="h-3.5 w-3.5" aria-hidden="true" />
                <span>{errors.name}</span>
              </p>
            )}
          </div>

          {/* Your Email */}
          <div>
            <label
              htmlFor="contact-email"
              className="block text-sm font-medium text-[#0B1020] mb-2"
            >
              Your Email <span className="text-[#3985F6]">*</span>
            </label>
            <input
              id="contact-email"
              name="email"
              type="email"
              autoComplete="email"
              required
              placeholder="you@example.com"
              value={formState.email}
              onChange={handleChange('email')}
              aria-invalid={Boolean(errors.email)}
              aria-describedby={errors.email ? 'contact-email-error' : undefined}
              className={inputBaseClass(Boolean(errors.email))}
            />
            {errors.email && (
              <p
                id="contact-email-error"
                role="alert"
                className="mt-1.5 inline-flex items-center gap-1.5 text-xs font-medium text-rose-600"
              >
                <AlertCircle className="h-3.5 w-3.5" aria-hidden="true" />
                <span>{errors.email}</span>
              </p>
            )}
          </div>

          {/* Your Message */}
          <div>
            <label
              htmlFor="contact-message"
              className="block text-sm font-medium text-[#0B1020] mb-2"
            >
              Your Message <span className="text-[#3985F6]">*</span>
            </label>
            <textarea
              id="contact-message"
              name="message"
              rows={5}
              required
              placeholder="Tell me about your idea, opportunity, or question..."
              value={formState.message}
              onChange={handleChange('message')}
              aria-invalid={Boolean(errors.message)}
              aria-describedby={
                errors.message ? 'contact-message-error' : undefined
              }
              className={`${inputBaseClass(Boolean(errors.message))} resize-y min-h-[130px]`}
            />
            {errors.message && (
              <p
                id="contact-message-error"
                role="alert"
                className="mt-1.5 inline-flex items-center gap-1.5 text-xs font-medium text-rose-600"
              >
                <AlertCircle className="h-3.5 w-3.5" aria-hidden="true" />
                <span>{errors.message}</span>
              </p>
            )}
          </div>

          {/* Two Distinct Submission Actions */}
          <div className="pt-2 grid grid-cols-1 sm:grid-cols-2 gap-3.5">
            <motion.button
              type="button"
              onClick={handleWhatsAppSubmit}
              whileTap={shouldReduceMotion ? undefined : { scale: 0.985 }}
              className="group inline-flex items-center justify-center gap-2.5 rounded-full border border-emerald-700 bg-emerald-700 px-5 py-3.5 text-sm font-semibold text-white transition-all duration-200 hover:bg-emerald-800 hover:shadow-[0_10px_28px_-12px_rgba(4,120,87,0.75)] cursor-pointer"
            >
              <MessageCircle className="h-4 w-4" aria-hidden="true" />
              <span>Send via WhatsApp</span>
            </motion.button>

            <motion.button
              type="button"
              onClick={handleEmailSubmit}
              whileTap={shouldReduceMotion ? undefined : { scale: 0.985 }}
              className="group inline-flex items-center justify-center gap-2.5 rounded-full border border-[#3985F6] bg-[#3985F6] px-5 py-3.5 text-sm font-semibold text-white transition-all duration-200 hover:bg-[#2b74e4] hover:shadow-[0_10px_28px_-12px_rgba(57,133,246,0.75)] cursor-pointer"
            >
              <Mail className="h-4 w-4" aria-hidden="true" />
              <span>Send via Email</span>
            </motion.button>
          </div>

          {/* Honest Channel Review Feedback */}
          {channelFeedback && (
            <div
              role="status"
              className="rounded-2xl border border-[#3985F6]/25 bg-[#3985F6]/8 p-4 flex items-start gap-3 text-xs sm:text-sm leading-[1.6] text-[#0B1020]"
            >
              <CheckCircle2
                className="h-4 w-4 shrink-0 mt-0.5 text-[#3985F6]"
                aria-hidden="true"
              />
              <span>{channelFeedback.text}</span>
            </div>
          )}
        </form>
      </div>
    </AnimatedSection>
  );
}
